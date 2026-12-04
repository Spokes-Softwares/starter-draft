import { ChartFooterProps } from "./types";

export default function ChartFooter({ footer }: { footer: ChartFooterProps }) {
  return (
    <section className="grid w-full items-start gap-2">
      {footer.footerText ? (
        <div className="flex items-center gap-2 leading-none font-medium">
          {footer.footerText}
        </div>
      ) : null}
      {footer.footerSubText ? (
        <div className="flex items-center gap-2 leading-none text-muted-foreground">
          {footer.footerSubText}
        </div>
      ) : null}
    </section>
  );
}
