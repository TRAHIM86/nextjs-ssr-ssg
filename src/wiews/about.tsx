import { getTranslations } from "next-intl/server";
import Image from "next/image";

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

      <Image
        src="/joda.png"
        alt="star_wars"
        width={250}
        height={300}
        sizes="(max-width: 767px) 250px, (max-width: 1280px) 50vw, 640px"
        className="w-[250px] md:w-1/2 md:max-w-[640px] h-auto"
      />
    </div>
  );
};
