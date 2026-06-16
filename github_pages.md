# GitHub Pages 배포 가이드

별도의 public 저장소를 만들어 테트리스 앱을 GitHub Pages에 배포하는 방법입니다.

---

## 1. 새 public 저장소 생성

### 방법 A — GitHub 웹 UI

1. [github.com/new](https://github.com/new) 접속
2. Repository name 입력 (예: `tetris`)
3. **Public** 선택
4. **Create repository** 클릭

### 방법 B — GitHub CLI

```bash
gh repo create tetris --public
```

---

## 2. 파일 복사 및 초기 Push

```bash
# 새 폴더 생성 및 초기화
mkdir tetris-deploy && cd tetris-deploy
git init
git branch -M main

# 테트리스 파일 복사 (현재 repo 기준)
cp /path/to/day01/tetris/index.html .
cp /path/to/day01/tetris/style.css .
cp /path/to/day01/tetris/tetris.js .

# 커밋 및 push
git add .
git commit -m "feat: 테트리스 게임 배포"
git remote add origin https://github.com/<username>/tetris.git
git push -u origin main
```

> `<username>`은 본인의 GitHub 사용자명으로 변경하세요.

---

## 3. GitHub Pages 활성화

1. 저장소 페이지에서 **Settings** 탭 클릭
2. 좌측 메뉴에서 **Pages** 선택
3. **Branch** 항목에서 `main` 선택, 폴더는 `/ (root)` 유지
4. **Save** 클릭

배포 완료까지 약 1~2분 소요됩니다.

---

## 4. 접속 URL

```
https://<username>.github.io/tetris/
```

저장소 Settings → Pages 화면에서도 URL을 확인할 수 있습니다.

---

## 5. 이후 업데이트

파일을 수정하고 main 브랜치에 push하면 GitHub Actions가 자동으로 재배포합니다.

```bash
# 파일 수정 후
git add .
git commit -m "update: 변경 내용"
git push
```

재배포 진행 상황은 저장소의 **Actions** 탭에서 확인할 수 있습니다.
