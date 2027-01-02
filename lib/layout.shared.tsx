import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { Emblem } from "@/components/emblem";
import { appName, libraryUrl } from "./shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <Emblem className="size-6" />
          {appName}
        </>
      ),
    },
    githubUrl: libraryUrl,
  };
}
