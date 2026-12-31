import {
  BsBluesky,
  BsDiscord,
  BsGithub,
  BsInstagram,
  BsLinkedin,
  BsTiktok,
  BsTwitterX,
  BsWhatsapp,
  BsYoutube,
} from "react-icons/bs";
import ossAfricaLogo from "@/assets/images/ossafrica-logo-main-transparent.png";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import JoinButtons from "@/components/shared/JoinButtons";
import { DISCORD_URL, WHATSAPP_URL } from "@/data/community";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white pb-10">
      <div aria-hidden="true" className="weave h-6"/>
      <Container className="pt-16 md:pt-24">
        {/* Stay in touch */}
        <div
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-8">
          <h2
            className="type-heading max-w-2xl">
            Stay in the Loop <br/> with{" "}
            <Highlight tone="dark">OSSAfrica</Highlight>
          </h2>

          <div className="flex flex-col gap-4 max-w-md">
            <p className="type-body text-white/85">
              Join us on Discord or WhatsApp to hear about new events, projects,
              and ways to contribute.
            </p>
            <JoinButtons variant="light"/>
          </div>
        </div>

        <div className="border-t border-white/20 mb-16"/>

        {/* Main Content Flexbox Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-16 justify-between">
          {/* Brand Column */}
          <div className="flex flex-col gap-6 max-w-md">
            <div className="bg-footer-ossafrica/50 w-fit p-4 rounded-lg">
              <img
                src={ossAfricaLogo}
                alt="OSSAfrica Logo"
                className="h-30 w-auto object-contain"
              />
            </div>
            <p className="type-body text-white/85">
              Building a Secure and Open Future for Africa.
            </p>
            <OSSButton
              to="/community"
              hash="get-involved"
              variant="outlineLight"
            >
              Join Us
            </OSSButton>
          </div>

          {/* Links Columns Wrapper */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:flex sm:gap-12 lg:gap-24">
            <div className="row-span-2 space-y-6">
              <h3 className="type-card">
                Community
              </h3>
              <ul className="-my-2 type-body text-white/85 [&_a]:inline-block [&_a]:py-2">
                <li>
                  <a
                    href="https://github.com/OSSAfrica"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GitHub Organization
                  </a>
                </li>
                <li>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Discord Server
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Community
                  </a>
                </li>
                <li>
                  <a href="/events" className="hover:text-white transition-colors">
                    Events & Meetups
                  </a>
                </li>
                <li>
                  <a
                    href="/volunteer"
                    className="hover:text-white transition-colors"
                  >
                    Volunteer
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="type-card">
                Resources
              </h3>
              <ul className="-my-2 type-body text-white/85 [&_a]:inline-block [&_a]:py-2">
                <li>
                  <a
                    href="https://github.com/OSSAfrica/Governance/blob/main/SECURITY.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Security Policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/OSSAfrica/Governance/blob/main/CHARTER.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Governance Charter
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="type-card">
                Legal
              </h3>
              <ul className="-my-2 type-body text-white/85 [&_a]:inline-block [&_a]:py-2">
                <li>
                  <a
                    href="/code-of-conduct"
                    className="hover:text-white transition-colors"
                  >
                    Code of Conduct
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="type-small text-white/75">
            © 2025 - Present | OSSAfrica. All rights reserved.
          </p>
          <p className="type-small text-white/75">
            Site Developed with Caution by OSSAfrica
          </p>
          <div className="flex flex-wrap items-center justify-center text-white/85 sm:gap-2">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSSAfrica on Discord"
              className="p-2 hover:text-white transition-colors"
            >
              <BsDiscord className="w-5 h-5"/>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSSAfrica on WhatsApp"
              className="p-2 hover:text-white transition-colors"
            >
              <BsWhatsapp className="w-5 h-5"/>
            </a>
            <a
              href="https://x.com/ossafrica_org"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSSAfrica on X"
              className="p-2 hover:text-white transition-colors"
            >
              <BsTwitterX className="w-5 h-5"/>
            </a>
            <a
              href="https://bsky.app/profile/ossafrica.bsky.social"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSSAfrica on Bluesky"
              className="p-2 hover:text-white transition-colors"
            >
              <BsBluesky className="w-5 h-5"/>
            </a>
            <a
              href="https://github.com/OSSAfrica"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSSAfrica on GitHub"
              className="p-2 hover:text-white transition-colors"
            >
              <BsGithub className="w-5 h-5"/>
            </a>
            <a
              href="https://linkedin.com/company/OSSAfrica"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSSAfrica on LinkedIn"
              className="p-2 hover:text-white transition-colors"
            >
              <BsLinkedin className="w-5 h-5"/>
            </a>
            <a
              href="https://youtube.com/@OSSAfrica"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSSAfrica on YouTube"
              className="p-2 hover:text-white transition-colors"
            >
              <BsYoutube className="w-5 h-5"/>
            </a>
            <a
              href="https://instagram.com/ossafrica"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSSAfrica on Instagram"
              className="p-2 hover:text-white transition-colors"
            >
              <BsInstagram className="w-5 h-5"/>
            </a>
            <a
              href="https://tiktok.com/@ossafrica"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSSAfrica on TikTok"
              className="p-2 hover:text-white transition-colors"
            >
              <BsTiktok className="w-5 h-5"/>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
