# 실행 방법

빌드 과정 없이 브라우저에서 바로 실행할 수 있습니다.

## 방법 1. 파일 직접 열기

`index.html` 파일을 브라우저로 드래그하거나, 파일 탐색기에서 더블클릭합니다.

```
day01/tetris/index.html
```

## 방법 2. VS Code Live Server

VS Code에서 `index.html`을 열고 우하단의 **Go Live** 버튼을 클릭합니다.  
또는 `Alt+L` → `Alt+O` 단축키를 사용합니다.

## 방법 3. Python 로컬 서버

```bash
cd day01/tetris
python3 -m http.server 8080
```

브라우저에서 `http://localhost:8080` 접속

## 방법 4. Node.js serve

```bash
npx serve day01/tetris
```

브라우저에서 터미널에 출력된 주소로 접속

---

> 외부 라이브러리나 빌드 도구가 없으므로 방법 1(파일 직접 열기)로도 모든 기능이 정상 동작합니다.
