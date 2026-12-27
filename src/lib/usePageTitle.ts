import { useEffect } from "react";

const SITE_TITLE = "Bivamshu Khadka | The Computational Chronicle";

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Bivamshu Khadka` : SITE_TITLE;

    return () => {
      document.title = SITE_TITLE;
    };
  }, [title]);
}
