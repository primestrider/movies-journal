import { useTranslation } from "react-i18next"

export default function LandingPageView() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 px-6 text-gray-100">
      <div className="max-w-2xl animate-fade-in text-center">
        <h1 className="mb-4 text-6xl font-extrabold tracking-tight">
          <span className="text-sky-400">React</span> Boilerplate
        </h1>

        <p className="mb-6 text-lg leading-relaxed text-gray-300">
          {t("utils.landing.description_prefix")}{" "}
          <span className="font-semibold text-sky-400">React 19</span>,{" "}
          <span className="font-semibold text-sky-400">TypeScript</span>, {t("utils.landing.and")}{" "}
          <span className="font-semibold text-sky-400">Tailwind CSS v4</span>.
        </p>

        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-base text-gray-400">{t("utils.landing.generate_hint")}</p>
          <code className="w-fit rounded-md bg-gray-800 px-3 py-1 text-sky-400">
            npm run create-feature my-feature
          </code>
        </div>
      </div>

      <footer className="mt-20 animate-fade-in-slow text-sm text-gray-500">
        <p>
          © {new Date().getFullYear()} {t("utils.landing.footer")}
        </p>
      </footer>
    </div>
  )
}
