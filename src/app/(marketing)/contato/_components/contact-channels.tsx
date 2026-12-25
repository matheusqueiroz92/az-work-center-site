import { TextLink } from "@/components/ui/text-link";
import { contact } from "@/content/contact";

export function ContactChannels() {
  return (
    <div data-contact-channels="">
      <h2 className="text-foreground">{contact.channels.title}</h2>
      <ul>
        {contact.channels.items.map((channel) => (
          <li key={channel.type}>
            <p className="text-body-lg text-foreground font-semibold">
              {channel.displayValue}
            </p>
            <TextLink href={channel.href} openInNewTab={channel.openInNewTab}>
              {channel.actionLabel}
            </TextLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
