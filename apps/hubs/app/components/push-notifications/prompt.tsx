"use client";

import { Button } from "@repo/ui/components/shadcn-ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { useEffect, useState } from "react";
import { urlBase64ToUint8Array } from "./utils";
import { subscribeUser, unsubscribeUser } from "@/app/actions";

export type PushNotificationPromptProps = {
  unsubscribeFromPush: () => Promise<void>;
  subscribeToPush: () => Promise<void>;
};

export default function PushNotificationPrompt() {
  const [isSupported, setIsSupported] = useState(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(
    null,
  );

  useEffect(() => {
    if ("serviceWorker" in navigator && "PushManager" in window) {
      setIsSupported(true);
      registerServiceWorker();
    }
  }, []);

  async function registerServiceWorker() {
    const registration = await navigator.serviceWorker.register(
      new URL("../../../lib/service-worker.js", import.meta.url),
      {
        scope: "/",
        updateViaCache: "none",
      },
    );
    const sub = await registration.pushManager.getSubscription();
    setSubscription(sub);
  }

  async function subscribeToPush() {
    const registration = await navigator.serviceWorker.ready;
    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
      ),
    });
    setSubscription(sub);
    const serializedSub = JSON.parse(JSON.stringify(sub));
    await subscribeUser(serializedSub);
  }

  async function unsubscribeFromPush() {
    await subscription?.unsubscribe();
    setSubscription(null);
    await unsubscribeUser();
  }

  if (!isSupported) {
    return <p>This browser is not supported for push notifications</p>;
  }

  return (
    <section>
      <Card>
        <CardHeader>
          <Heading variant="h5">Push Notifications</Heading>
        </CardHeader>
        <CardContent>
          {subscription ? (
            <div className="grid gap-4">
              <p>You are currently subscribed to push notifications.</p>
              <Button variant="destructive">Unsubscribe</Button>
            </div>
          ) : (
            <div className="grid gap-4">
              <p>
                You are currently not subscribed to push notifications, please
                subscribe below
              </p>
              <Button variant="default">Subscribe</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
