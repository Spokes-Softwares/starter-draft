import { InstallToHomescreenPrompt } from "./components/install-to-homescreen/prompt";

function LandingPageContent() {
  return <InstallToHomescreenPrompt />;
}

export default async function Page() {
  return <LandingPageContent />;
}
