"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import Image from "next/image"

type ViewerProps = { src: string; title: string; label: string; issuer?: string }

export function ImageViewer({ src, title, label, issuer }: ViewerProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className={issuer ? "block w-full border-b py-4 text-left text-primary font-medium hover:underline" : "min-h-11 text-primary font-medium hover:underline"}>
        {label}
        {issuer && <small className="block">{issuer}</small>}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/80" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[61] flex h-[92dvh] w-[94vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl bg-background text-foreground shadow-xl"
        >
          <div className="flex shrink-0 items-center justify-between gap-2 border-b p-3">
            <Dialog.Title className="text-sm font-semibold sm:text-lg">{title}</Dialog.Title>
            <Dialog.Close className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-primary px-4 font-semibold text-primary-foreground">
              <X size={18} aria-hidden="true" /> Close
            </Dialog.Close>
          </div>
          <div className="relative min-h-0 flex-1 m-2">
            <Image src={src} alt={title} fill unoptimized className="object-contain" />
          </div>
          <a href={src} download className="shrink-0 py-3 text-center text-sm text-primary underline">
            Download full-size {issuer ? "certificate" : "poster"}
          </a>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
