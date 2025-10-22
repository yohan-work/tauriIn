tauri test

## Structure

```
tauriIn/
├── src-tauri/           # Rust 백엔드 (Tauri)
│   ├── src/
│   │   ├── main.rs      # Tauri 메인 앱 및 IPC 커맨드 정의
│   ├── Cargo.toml       # Rust 의존성
│   ├── build.rs         # 빌드 스크립트
│   └── tauri.conf.json  # Tauri 설정
├── app/                 # Next.js 프론트엔드
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx       # 메인 페이지
│   │   │   ├── page.module.css
│   │   │   ├── layout.tsx
│   │   │   └── globals.css
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── out/             # Next.js 빌드 출력
├── package.json         # 루트 패키지
└── README.md
```

## IPC Example

### Rust 커맨드 (src-tauri/src/main.rs)

```rust
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! Welcome to Tauri", name)
}

#[tauri::command]
fn add(a: i32, b: i32) -> i32 {
    a + b
}
```

### Next.js Frontend Call (app/src/app/page.tsx)

```typescript
import { invoke } from "@tauri-apps/api/core";

// Rust Commend call
const message = await invoke<string>("greet", { name: "World" });
const result = await invoke<number>("add", { a: 10, b: 20 });
```

### 새로운 Rust 커맨드 추가

1. `src-tauri/src/main.rs`에서 새로운 함수 정의:

```rust
#[tauri::command]
fn multiply(a: i32, b: i32) -> i32 {
    a * b
}
```

2. `invoke_handler`에 추가:

```rust
.invoke_handler(tauri::generate_handler![greet, add, multiply, get_system_info])
```

3. Next.js에서 사용:

```typescript
const result = await invoke<number>("multiply", { a: 5, b: 3 });
```
