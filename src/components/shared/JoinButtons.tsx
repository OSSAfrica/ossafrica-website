import { FaDiscord, FaWhatsapp } from "react-icons/fa";
import OSSButton from "@/components/primitives/OSSButton";
import { DISCORD_URL, WHATSAPP_URL } from "@/data/community";

// Tighter on phones, so the two still fit next to each other.
const buttonClass =
	"grow gap-1.5 whitespace-nowrap px-2 sm:grow-0 sm:gap-2 sm:px-5";

/** Join Discord and Join WhatsApp, side by side. */
export default function JoinButtons({
	variant = "primary",
}: {
	/** Use "light" on a dark section. */
	variant?: "primary" | "light";
}) {
	return (
		<div className="flex flex-wrap gap-2 sm:gap-3">
			<OSSButton
				href={DISCORD_URL}
				variant={variant}
				icon={false}
				className={buttonClass}
			>
				<FaDiscord size={16} aria-hidden="true" />
				Join Discord
			</OSSButton>
			<OSSButton
				href={WHATSAPP_URL}
				variant={variant}
				icon={false}
				className={buttonClass}
			>
				<FaWhatsapp size={16} aria-hidden="true" />
				Join WhatsApp
			</OSSButton>
		</div>
	);
}
