import { cn } from "@/lib/utils";

const Container = ({
  children,
  className,
}: {
  children: string;
  className?: string;
}) => {
  return <div className={cn("mx-auto max-w-7xl px-8")}>{children}</div>;
};

export default Container;
