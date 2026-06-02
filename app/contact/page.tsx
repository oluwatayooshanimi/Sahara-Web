import type { Metadata } from "next";
import { ContactFaq } from "@/components/contact-faq";
import { contactMapOffices, offices } from "@/data/site";
import { EnvelopeIcon, HomeIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { ContactMap } from "@/components/contact-map";

export const metadata: Metadata = { title: "Contact", description: "Contact Sahara Group and find key office information." };

const dubaiOffice = offices.find((office) => office.city === "Dubai")!;
const mapCountries = ["Nigeria", "Côte d'Ivoire", "Ghana", "UAE"];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[672px] overflow-hidden px-5 pb-14 pt-36 text-white sm:px-8 lg:px-12">
        <img src="/IMAGE/contact-header.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/15" />
        <div className="relative mx-auto flex w-full max-w-[1416px] flex-col justify-between">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.18em]">
            <HomeIcon className="h-3 w-3" /> Contact
          </p>
          <h1 className="text-[2.8rem] font-light tracking-[-.06em] lg:text-[5rem]">Contact</h1>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:px-11 lg:py-20">
        <div className="mx-auto max-w-[1416px]">
          {/* Head office details */}
          <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-start">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[.24em] text-[#ce3732] lg:text-xs">
              Head office
            </p>
            <div>
              <h2 className="max-w-xl text-2xl font-light leading-[1.35] tracking-[-.03em] text-black lg:text-3xl">
                Our business operations cut across Africa, Europe, Asia and the Middle East.
              </h2>
              <div className="mt-8 space-y-4 text-sm leading-6 text-black/55 lg:text-base">
                <p className="flex gap-4">
                  <MapPinIcon className="mt-1 h-4 w-4 shrink-0 text-[#ce3732]" />
                  <span>{dubaiOffice.address}</span>
                </p>
                <p className="flex gap-4">
                  <EnvelopeIcon className="mt-1 h-4 w-4 shrink-0 text-[#ce3732]" />
                  <a className="focus-ring rounded-sm hover:underline" href={`mailto:${dubaiOffice.email}`}>{dubaiOffice.email}</a>
                </p>
                <p className="flex gap-4">
                  <PhoneIcon className="mt-1 h-4 w-4 shrink-0 text-[#ce3732]" />
                  <a className="focus-ring rounded-sm hover:underline" href={`tel:${dubaiOffice.phone.replaceAll(" ", "")}`}>{dubaiOffice.phone}</a>
                </p>
              </div>
            </div>
          </div>

          {/* Interactive dark map — chips + flyTo handled inside ContactMap */}
          <div className="relative mt-14 min-h-[34rem] overflow-hidden rounded-3xl bg-[#111] lg:min-h-[44rem]">
            <ContactMap
              offices={contactMapOffices.map(([name, address]) => ({ name, address }))}
              countries={mapCountries}
              contactMapOffices={contactMapOffices}
            />
          </div>
        </div>
      </section>

      <ContactFaq />
    </>
  );
}
