"use client";

import { useEffect, useState } from "react";
import { recordLoginViaAppHandler } from "@/actions/record-login-via-app";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@repo/ui/components/shadcn-ui/dialog";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { Plus, Share } from "lucide-react";
import { Button } from "@repo/ui/components/shadcn-ui/button";
import { useRouter } from "next/navigation";

const RECORDED_SESSION_KEY = "spokes-hubs-login-via-app-recorded";
const DASHBOARD_PATH = "/dashboard";

/**Standalone
 * If the user has opened the browser from their desktop/phone screen,
 * this is classed as standalone. If standalone = true, it wont prompt to install
 *
 * The dismissal is deliberately not persisted, so the prompt shows again the
 * next time the user lands on this page (e.g. after logging in).
 */
export function InstallToHomescreenPrompt() {
  const router = useRouter();
  const [showPrompt, setShowPrompt] = useState<boolean>(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

    if (standalone && !sessionStorage.getItem(RECORDED_SESSION_KEY)) {
      sessionStorage.setItem(RECORDED_SESSION_KEY, "true");
      void recordLoginViaAppHandler();
    }

    // Only iOS browsers are prompted; everyone else goes straight through.
    if (standalone || !isIOS) {
      router.replace(DASHBOARD_PATH);
      return;
    }

    setShowPrompt(true);
  }, [router]);

  function continueToDashboard() {
    setShowPrompt(false);
    router.replace(DASHBOARD_PATH);
  }

  return (
    <Dialog
      open={showPrompt}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) continueToDashboard();
      }}
      
    >
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <Heading variant="h5" className="font-bold">
            Please Add to Homescreen
          </Heading>
        </DialogHeader>
        <p className="text-lg text-center">
          To install this app on your device, tap the share button{" "}
          <Share className="inline size-4" /> and then &quot;Add to Home
          Screen&quot; <Plus className="inline size-4" />
        </p>
        <DialogDescription className="text-center">
          This app has been designed to be used from your homescreen. Some
          features may not work as expected if run in your browser.
        </DialogDescription>
        <DialogClose
          render={
            <Button variant="default" className="w-full">
              Continue
            </Button>
          }
        />
      </DialogContent>
    </Dialog>
  );
}
