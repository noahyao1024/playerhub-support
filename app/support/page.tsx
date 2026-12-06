import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Set up Playerhub and troubleshoot playback on Apple TV, iPhone, and iPad.",
};

const steps = [
  {
    number: "01",
    title: "Share a media folder",
    body: "Enable SMB file sharing on your NAS, Mac, or PC. Note the server address, share name, username, and password.",
  },
  {
    number: "02",
    title: "Connect from Playerhub",
    body: "On Apple TV, open Settings and choose NAS Sources or Discover Servers. On iPhone or iPad, open the Files tab and tap Find servers on this network or Add server. You can also enter the server address manually.",
  },
  {
    number: "03",
    title: "Browse and play",
    body: "Open the connected share and choose a video. Network checks are estimates, not a guarantee against buffering during a bitrate spike.",
  },
];

export default function SupportPage() {
  return (
    <main>
      <div className="ambient ambient-one" />
      <SiteHeader />

      <section className="page-hero shell">
        <p className="eyebrow">Playerhub support</p>
        <h1>First connection. First frame.</h1>
        <p>
          Playerhub plays media from a server you control. This guide takes you
          from an empty library to your first video on Apple TV, iPhone or
          iPad.
        </p>
      </section>

      <section className="steps shell" aria-labelledby="setup-title">
        <div className="section-heading compact">
          <p className="eyebrow">Quick start</p>
          <h2 id="setup-title">Connect in three steps.</h2>
        </div>
        <div className="step-list">
          {steps.map((step) => (
            <article className="step" key={step.number}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="support-grid shell">
        <article className="support-card">
          <p className="eyebrow">Cannot find a server</p>
          <h2>Discovery needs permission.</h2>
          <p>
            In the device&apos;s Settings, open Privacy &amp; Security, then Local
            Network, and make sure Playerhub is allowed. Confirm that the device
            and server are on the same network and are not isolated by a
            guest Wi-Fi setting.
          </p>
          <p>
            Discovery is optional. In Playerhub, choose Add Server and enter a
            hostname such as <code>media-server.local</code> or a local IP
            address. On iPhone and iPad, DLNA servers don&apos;t show up in the
            search, so add them this way.
          </p>
        </article>

        <article className="support-card">
          <p className="eyebrow">Login fails</p>
          <h2>Check the share, not only the server.</h2>
          <p>
            Confirm that the account can read the selected shared folder. Some
            NAS devices require a separate permission for each share even when
            the username and password are correct.
          </p>
          <p>
            Edit the saved source after changing a password so the device
            Keychain credential is refreshed. Removing a source does not delete
            its original videos.
          </p>
        </article>

        <article className="support-card">
          <p className="eyebrow">4K keeps buffering</p>
          <h2>Measure the path to the file.</h2>
          <p>
            A high-bitrate title can need substantially more bandwidth than its
            average bitrate during complex scenes. Use wired Ethernet or strong
            5 GHz/6 GHz Wi-Fi, keep the NAS on a wired connection, and avoid a
            guest or mesh relay path when possible.
          </p>
          <p>
            Where a playback bandwidth check is offered, read its measured
            result and buffer status. A passed sample is not a guarantee for
            the entire movie, every codec, or a congested wireless link.
          </p>
        </article>
        <article className="support-card">
          <p className="eyebrow">iPhone and iPad</p>
          <h2>References and offline copies are different.</h2>
          <p>
            A Files reference still needs access to its original location. Use
            Copy video to app or Save to this device for a separate local copy,
            then wait for completion in the corresponding manager. A cached
            folder listing alone does not make its videos available offline.
            Protected, live and authenticated HLS downloads are not supported.
          </p>
        </article>

        <article className="support-card">
          <p className="eyebrow">No server yet</p>
          <h2>Try it with the built-in samples.</h2>
          <p>
            On Apple TV, choose Try Demo Library on Home. On iPhone or iPad,
            tap Try offline samples on Home. The samples play without a
            network and include subtitles.
          </p>
          <p>
            On iPhone or iPad you can also tap Open video to play a file from
            the Files app.
          </p>
        </article>

        <article className="support-card">
          <p className="eyebrow">Subtitles are missing</p>
          <h2>Keep sidecars beside the video.</h2>
          <p>
            For sidecar subtitles, place the subtitle in the same folder and
            use the same base filename as the movie. Embedded subtitles can be
            selected from the player&apos;s subtitle menu.
          </p>
          <p>
            Automatic subtitle search is optional and uses OpenSubtitles. The
            exact available languages depend on that service and the title.
          </p>
        </article>
      </section>

      <section className="steps shell" aria-labelledby="limits-title">
        <div className="section-heading compact">
          <p className="eyebrow">Before you start</p>
          <h2 id="limits-title">Known limitations.</h2>
        </div>
        <ul className="limit-list">
          <li>
            Downloading a stream on iPhone or iPad can be slow on a slow
            network. Downloads shows a hint when progress stops.
          </li>
          <li>
            iPhone and iPad don&apos;t find DLNA servers on their own. Tap Add
            server in the Files tab and enter the server&apos;s address.
          </li>
          <li>
            There is no iCloud sync. Each device keeps its own library, servers
            and watch progress.
          </li>
          <li>
            Picture in Picture and AirPlay work with some video formats and not
            others.
          </li>
          <li>
            4K and HDR playback depend on the file, your network and your
            device, so they aren&apos;t guaranteed.
          </li>
        </ul>
      </section>

      <section className="contact-panel shell">
        <div>
          <p className="eyebrow">Still stuck?</p>
          <h2>Tell us what happened.</h2>
          <p>
            Include the device model and OS version, app build, server brand, protocol,
            file format, and the exact message shown by Playerhub. Never email
            your server password.
          </p>
        </div>
        <a className="button button-primary" href="mailto:hi@noahyao.me">
          Email support
        </a>
      </section>

      <div className="inline-note shell">
        Looking for data details? Read the{" "}
        <Link href="/privacy">Playerhub Privacy Policy</Link>.
      </div>

      <div className="inline-note shell">
        Playerhub plays video with VLCKit, which is licensed under the LGPL.
        The source and build recipe for the version in the app are at{" "}
        <a href="https://github.com/noahyao1024/playerhub-support/tree/main/vlckit">
          github.com/noahyao1024/playerhub-support/vlckit
        </a>
        .
      </div>

      <SiteFooter />
    </main>
  );
}
