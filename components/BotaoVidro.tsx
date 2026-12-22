/** Botão de vidro para links comuns. Para WhatsApp, use WhatsAppLink. */
export default function BotaoVidro({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: string;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`botao botao-claro vidro ${className}`}
    >
      <span data-texto={children}>{children}</span>
    </a>
  );
}
