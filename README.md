# Student GitHub Actions CI/CD Lab

Dự án này được chuẩn bị cho bài thực hành **GitHub Actions CI/CD**. Repository mẫu có ứng dụng Node.js đơn giản, test bằng Jest, workflow CI để test/build/upload artifact và workflow CD để mô phỏng deploy với `environment` + `secret`.

## 1. Thành phần project

```text
student-github-actions-lab/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── site/
│   └── index.html
├── app.js
├── app.test.js
├── build.js
├── package.json
├── .gitignore
└── README.md
```

## 2. Chức năng chính

- `app.js`: chứa các hàm JavaScript mẫu `sum`, `multiply`, `getLabInfo`.
- `app.test.js`: chứa test Jest cho các hàm trong `app.js`.
- `build.js`: tạo thư mục `dist`, copy file cần thiết và sinh `build-info.json`.
- `.github/workflows/ci.yml`: workflow CI chạy khi `push` hoặc `pull_request`.
- `.github/workflows/deploy.yml`: workflow CD mô phỏng deploy sau khi CI thành công.

## 3. Chạy thử trên máy cá nhân

Cài dependency:

```bash
npm install
```

Chạy ứng dụng:

```bash
npm start
```

Chạy test:

```bash
npm test
```

Chạy build:

```bash
npm run build
```

Sau khi build thành công, thư mục `dist/` sẽ được tạo ra.

## 4. Đưa project lên GitHub

Tạo repository GitHub tên:

```text
student-github-actions-lab
```

Sau đó chạy các lệnh sau trong thư mục project:

```bash
git init
git add .
git commit -m "Create GitHub Actions CI/CD lab project"
git branch -M main
git remote add origin https://github.com/<username>/student-github-actions-lab.git
git push -u origin main
```

Thay `<username>` bằng username GitHub của bạn.

## 5. Workflow CI

File CI nằm tại:

```text
.github/workflows/ci.yml
```

Workflow này sẽ chạy khi:

- `push` vào nhánh `main` hoặc `develop`
- tạo hoặc cập nhật `pull_request` vào nhánh `main`

Các bước chính:

1. Checkout source code bằng `actions/checkout@v4`
2. Setup Node.js bằng `actions/setup-node@v4`
3. Cài dependencies bằng `npm install`
4. Chạy test bằng `npm test`
5. Build project bằng `npm run build`
6. Upload artifact `build-output` từ thư mục `dist`

## 6. Workflow CD

File deploy nằm tại:

```text
.github/workflows/deploy.yml
```

Workflow này có thể chạy theo 2 cách:

- tự động sau khi workflow `Node.js CI` hoàn tất thành công
- chạy thủ công bằng nút **Run workflow** trong tab Actions

Workflow có sử dụng:

- `environment` tên `production`
- repository secret tên `DEPLOY_TOKEN`
- bước mô phỏng deploy bằng shell script

## 7. Tạo repository secret

Vào repository GitHub rồi thực hiện:

```text
Settings → Secrets and variables → Actions → New repository secret
```

Tạo secret:

```text
Name: DEPLOY_TOKEN
Value: demo-token-123
```

Lưu ý: trong workflow thật, không được in giá trị secret ra log. Project này chỉ kiểm tra secret có tồn tại hay không.

## 8. Tạo pull request để kiểm tra CI

Tạo nhánh mới:

```bash
git checkout -b develop
```

Sửa file bất kỳ, ví dụ `app.js`, sau đó:

```bash
git add .
git commit -m "Update app for pull request test"
git push -u origin develop
```

Vào GitHub tạo pull request từ `develop` vào `main`. Workflow CI sẽ tự động chạy cho pull request.

## 9. Nội dung cần chụp màn hình khi nộp bài

Nên chụp các màn hình sau:

1. Cấu trúc repository có thư mục `.github/workflows`
2. Nội dung file `ci.yml`
3. Nội dung file `deploy.yml`
4. Workflow `Node.js CI` chạy thành công
5. Artifact `build-output` xuất hiện trong workflow run
6. Workflow `Deploy Demo` chạy thành công
7. Repository secret `DEPLOY_TOKEN` đã được tạo, không chụp giá trị secret
8. Pull request kích hoạt CI thành công

## 10. Lỗi thường gặp

### Workflow không chạy

Kiểm tra:

- file workflow có nằm đúng trong `.github/workflows` không
- file YAML có sai indent không
- bạn có push đúng nhánh `main` hoặc `develop` không

### Test lỗi

Chạy thử local:

```bash
npm install
npm test
```

Nếu lỗi, kiểm tra lại `app.js`, `app.test.js` và script `test` trong `package.json`.

### Build không tạo artifact

Chạy thử:

```bash
npm run build
```

Kiểm tra thư mục `dist/` có được tạo không.

### Deploy cảnh báo thiếu secret

Tạo repository secret tên chính xác là:

```text
DEPLOY_TOKEN
```

## 11. Đối chiếu yêu cầu bài lab

| Yêu cầu | Đã có trong project |
|---|---|
| Tạo project Node.js đơn giản | Có `app.js`, `package.json` |
| Viết ít nhất 1 hàm JavaScript và 1 test | Có `sum`, `multiply`, `getLabInfo` và test Jest |
| Workflow chạy khi push | Có trong `ci.yml` |
| Workflow chạy khi pull_request | Có trong `ci.yml` |
| Checkout source | Có `actions/checkout@v4` |
| Setup Node.js | Có `actions/setup-node@v4` |
| Install dependencies | Có `npm install` |
| Run test | Có `npm test` |
| Run build | Có `npm run build` |
| Upload artifact | Có `actions/upload-artifact@v4` |
| Deploy chỉ khi CI thành công | Có `workflow_run` + điều kiện success |
| Có environment | Có `production` |
| Có sử dụng secret | Có `secrets.DEPLOY_TOKEN` |

## 12. Gợi ý nội dung mô tả khi nộp

Repository này triển khai quy trình CI/CD cơ bản bằng GitHub Actions. Khi có thay đổi mã nguồn, workflow CI tự động cài dependencies, chạy test, build project và upload artifact. Sau khi CI thành công, workflow deploy demo chạy trên environment `production` và sử dụng repository secret `DEPLOY_TOKEN` để mô phỏng triển khai an toàn.
