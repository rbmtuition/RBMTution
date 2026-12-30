import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  accent?: "gold" | "teal";
  className?: string;
  reveal?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  accent = "gold",
  className,
  reveal = true,
}: SectionHeadingProps) {
  return (
    <div
      data-reveal={reveal ? "" : undefined}
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "text-[12px] font-extrabold tracking-[0.16em] uppercase",
            tone === "dark"
              ? accent === "teal"
                ? "text-teal-300"
                : "text-gold-400"
              : accent === "teal"
                ? "text-teal-700"
                : "text-gold-600",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-3 text-[2rem] leading-[1.06] font-extrabold tracking-[-0.04em] sm:text-4xl lg:text-[2.7rem]",
          tone === "dark" && "text-white",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-[580px] text-base leading-[1.65] sm:text-[17px]",
            align === "center" && "mx-auto",
            tone === "dark" ? "text-[#a8b2c1]" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
