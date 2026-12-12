# The container that reads the contact sheet aloud: Orca, the screen reader of Linux, and the Chromium of Playwright. Guidepup, which
# drives Orca, comes with the image. container.ts gives the version of Playwright from package.json, so the browser is the one of the other tests.
ARG GUIDEPUP_VERSION=0.41.0
FROM ghcr.io/guidepup/guidepup:${GUIDEPUP_VERSION}-ubuntu-resolute-node26
ARG PLAYWRIGHT_VERSION
RUN cd /opt/guidepup && npm install --no-audit --no-fund --save-exact "playwright@${PLAYWRIGHT_VERSION}" && node_modules/.bin/playwright install --with-deps --no-shell chromium
COPY keep_early_events.py /tmp/
RUN cat /tmp/keep_early_events.py >> /usr/lib/python3/dist-packages/speechd/client.py && python3 -c 'from speechd import client; assert client._CallbackHandler.__name__ == "_KeepingCallbackHandler"'
