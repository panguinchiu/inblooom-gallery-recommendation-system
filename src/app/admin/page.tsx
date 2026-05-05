import { loginAction, logoutAction } from "@/app/admin/actions";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { pageSlugs } from "@/lib/content";

export const dynamic = "force-dynamic";

const pageNames: Record<(typeof pageSlugs)[number], string> = {
  home: "首頁",
  about: "關於",
  method: "方法",
  session: "個案",
  faq: "FAQ",
  course: "課程",
  contact: "聯絡",
};

type AdminPageProps = {
  searchParams?: {
    error?: string;
  };
};

export default function AdminPage({ searchParams }: AdminPageProps) {
  const authenticated = isAdminAuthenticated();
  const passwordConfigured = Boolean(process.env.ADMIN_PASSWORD);

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-bg-primary px-6 py-16 text-text-primary sm:px-10">
        <section className="mx-auto max-w-md">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-dark/60">
            Carol Content Editor
          </p>
          <h1 className="mt-6 text-4xl font-light leading-tight text-accent-dark">
            管理入口
          </h1>
          <p className="mt-8 text-base leading-8 text-text-primary/68">
            這裡只用來調整文字與圖片。版面、設計與 AEO 結構都已鎖定。
          </p>

          {!passwordConfigured ? (
            <p className="mt-10 border border-accent-soft bg-highlight/60 p-5 text-sm leading-7 text-text-primary/70">
              尚未設定 ADMIN_PASSWORD。請先在環境變數中加入密碼。
            </p>
          ) : (
            <form action={loginAction} className="mt-10 grid gap-6">
              <label className="grid gap-3 text-sm tracking-[0.08em] text-text-primary/62">
                密碼
                <input
                  className="border-0 border-b border-accent-soft bg-transparent px-0 py-4 text-lg outline-none focus:border-accent-dark"
                  name="password"
                  type="password"
                />
                <span className="text-xs leading-6 tracking-normal text-text-primary/50">
                  請輸入單一管理密碼。沒有註冊，也沒有多使用者設定。
                </span>
              </label>
              {searchParams?.error ? (
                <p className="text-sm text-accent-dark">密碼不正確，請再試一次。</p>
              ) : null}
              <button
                className="w-fit border-b border-accent-dark pb-2 text-sm tracking-[0.16em] text-accent-dark transition-opacity hover:opacity-60"
                type="submit"
              >
                進入
              </button>
            </form>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg-primary px-6 py-16 text-text-primary sm:px-10">
      <section className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-8 border-b border-accent-soft pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-dark/60">
              Carol Content Editor
            </p>
            <h1 className="mt-5 text-5xl font-light text-accent-dark">內容管理</h1>
            <p className="mt-6 max-w-2xl leading-8 text-text-primary/66">
              選擇頁面後，只能修改文字、FAQ 內容與圖片。AEO 結構、頁面順序與設計設定不會出現在這裡。
            </p>
          </div>
          <form action={logoutAction}>
            <button
              className="border-b border-accent-dark pb-2 text-xs tracking-[0.16em] text-accent-dark"
              type="submit"
            >
              登出
            </button>
          </form>
        </div>

        <nav className="mt-16 grid gap-4 sm:grid-cols-2">
          {pageSlugs.map((slug) => (
            <a
              className="border border-accent-soft bg-highlight/35 p-6 transition-colors hover:bg-highlight/70"
              href={`/admin/edit/${slug}`}
              key={slug}
            >
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-dark/55">
                {slug}
              </span>
              <span className="mt-4 block text-3xl font-light text-accent-dark">
                {pageNames[slug]}
              </span>
              <span className="mt-5 block text-sm leading-7 text-text-primary/60">
                固定版型，只編輯內容。
              </span>
            </a>
          ))}
        </nav>
      </section>
    </main>
  );
}
