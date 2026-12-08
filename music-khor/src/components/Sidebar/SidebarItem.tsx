import * as Icons from "@radix-ui/react-icons";

export default function SidebarItem({ href, iconName, children, active = false }) {
  const IconComponent = Icons[iconName];

  return (
    <li>
      <a
        href={href}
        aria-current={active ? "page" : undefined}
        className={`flex gap-4 py-3.5 font-semibold transition-colors duration-300 ease-in-out
        ${active ? "text-zinc-100" : "text-zinc-400 hover:text-zinc-100"}`}
      >
        {IconComponent ? (
          <IconComponent className="h-6 w-6" />
        ) : (
          <span className="h-6 w-6" />
        )}
        {children}
      </a>
    </li>
  );
}
