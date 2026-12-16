import { getTranslations } from "next-intl/server";

// серверный статичный
export const About = async () => {
  // получить группу из словаря
  const t = await getTranslations("AboutPage");

  return (
    <div>
      <div className="border-1 border-yellow-300">
        <p>{t("infoAbout")}</p>
        <div>{t("autor")}</div>
        <a
          href="https://github.com/rolling-scopes-school/tasks/blob/master/react/modules/tasks/functional-routing.md"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("link")}
        </a>
      </div>
    </div>
  );
};
