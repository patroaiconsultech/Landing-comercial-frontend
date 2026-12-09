"""Real Chromium + Nginx + FastAPI with synthetic AI provider; no external AI calls."""
import os
from pathlib import Path
import subprocess
import sys
import time
from urllib.request import urlopen
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
backend=ROOT/"ci-backend"
base="http://127.0.0.1:8080"
env={**os.environ,"CHAT_ENABLED":"true","MULTIPLICA_CHAT_ENABLED":"true","OPENAI_API_KEY":"synthetic-ci-only","CHAT_DAILY_LIMIT":"50"}
fixture="""
import app as a
import uvicorn
def synthetic(message, history, language, *, instructions=None):
    if instructions is None:
        return 'fixture: commercial'
    assert 'Gerente Virtual' in instructions and 'pre-MVP' in instructions
    return 'fixture: ' + language + ' ' + message
a.call_provider=synthetic
uvicorn.run(a.app,host='127.0.0.1',port=8000,access_log=False)
"""
p=subprocess.Popen([sys.executable,"-c",fixture],cwd=backend,env=env)
container="multi-r05-browser"
def wait(url):
    for _ in range(60):
        try:
            with urlopen(url,timeout=2) as response:
                if response.status==200:return
        except OSError:pass
        time.sleep(.5)
    raise RuntimeError("service unavailable: "+url)
try:
    wait("http://127.0.0.1:8000/healthz")
    subprocess.run(["docker","run","-d","--rm","--network","host","--name",container,"-e","PORT=8080","-e","BACKEND_INTERNAL_URL=http://127.0.0.1:8000","multi-r05-local"],check=True)
    wait(base+"/healthz")
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        page=browser.new_page(viewport={"width":1280,"height":900})
        page.route("**/*",lambda route:route.continue_() if route.request.url.startswith(base) or route.request.url.startswith("data:") else route.abort())
        response=page.goto(base+"/multiplica/")
        assert response.status==200
        page.wait_for_function("document.querySelector('#multiStatus').textContent.startsWith('Serviço de IA disponível')")
        assert page.locator("img").count()==5
        assert page.evaluate("Array.from(document.images).every(i=>i.complete && i.naturalWidth>0)")
        assert page.locator("#multiSend").is_disabled()
        page.locator("#multiMessage").fill("O que é o projeto?")
        assert page.locator("#multiSend").is_disabled()
        page.locator("#multiConsent").check()
        page.locator("#multiSend").click()
        page.wait_for_function("document.querySelector('#multiReply').textContent.includes('fixture: pt O que é o projeto?')")
        page.locator("#en").click()
        assert "Virtual Project Manager" in page.locator("#multiLabel").inner_text()
        page.locator("#multiMessage").fill("What is the roadmap?")
        page.locator("#multiSend").click()
        page.wait_for_function("document.querySelector('#multiReply').textContent.includes('fixture: en What is the roadmap?')")
        page.locator("#multiConsent").uncheck()
        assert page.locator("#multiReply").inner_text()==""
        assert page.locator("#multiSend").is_disabled()
        assert page.locator("#contactBtn").get_attribute("href")=="https://wa.me/5551989697605"
        page.locator("#faq button").first.click()
        assert page.locator("#answer").inner_text()
        page.set_viewport_size({"width":390,"height":844})
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1")
        assert page.request.get(base+"/v1/public/chat/status").json()["available"] is True
        assert page.request.post(base+"/v1/public/chat",data={"message":"commercial","consent":True,"language":"en"}).json()["reply"]=="fixture: commercial"
        print("PASS Chromium: images, PT/EN, consent, chat via Nginx/FastAPI, FAQs, mobile, contact link, commercial route (synthetic provider)")
        browser.close()
finally:
    subprocess.run(["docker","rm","-f",container],check=False)
    p.terminate()
    p.wait(timeout=10)
