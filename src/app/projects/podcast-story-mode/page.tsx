import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Metadata } from 'next'
import { withBasePath } from '@/app/paths'
import { SectionHeading } from '@/components/SectionHeading'
import { SiteShell } from '@/components/SiteShell'

export const metadata: Metadata = {
  title: 'Podcasts should be as easy to replay as an album | Mike Holm',
  description: 'A family listening case study and a proposal for Story Mode in existing podcast apps.'
}

const sections: [string, string[]][] = [
  [
    "Just play the next episode",
    [
      "My kids know what they want to hear. They might ask for episode five of season one of Molly of Denali, or to go back to a favorite episode of Keyshawn Solves It. I know what they mean. The hard part should not be getting the podcast player to do it.",
      "Consider a typical handoff between parents: with Mom, the kids listened to the first three episodes of season two. With Dad, they were listening to episodes four and five of season one. The next request could be for either season, or an episode they have heard ten times. There is no single correct place to resume.",
      "I want to choose the requested episode in CarPlay and let the rest of that season play. Instead, I have encountered episodes hidden because they were played, downloaded audio removed after listening, and playback lists that favor unheard content. Sometimes getting a run of old episodes back has meant marking them unplayed. The kids have not changed their minds about what they want; the app has changed what it presents.",
      "If an album behaved this way, it would be absurd. I can start a music album at track two, listen through track eight, then return to track one tomorrow and hear the tracks in order again. I do not have to tell the music player I never listened to them. That is the experience I want for a story podcast."
    ]
  ],
  [
    "Why the content format matters to a paying customer",
    [
      "I would happily pay for these stories as an album or audiobook. But some stories are distributed through podcast feeds or subscription services without a convenient equivalent album purchase. Access to a story does not necessarily mean I can take the audio files into a different player. I am not asking to bypass a paywall or copy protected material; I am asking to enjoy content I can legitimately access.",
      "That makes the podcast player part of the product experience. If I cannot easily replay the content in the supported app, switching to a music player is not necessarily an option. Nor should parents have to maintain a separate collection of audio files just to make a story play in order."
    ]
  ],
  [
    "A feed and a collection are two different listening jobs",
    [
      "For a news or discussion podcast, an unheard backlog is useful. Played status helps listeners keep up, and automatic removal of completed downloads saves space. I do not want to take those conveniences away.",
      "For a story series, the episodes form a collection. The order is meaningful, completed episodes are still valuable, and the next episode is determined by where I choose to start, not by whether I have listened to it before. The same person may want both kinds of experience for different shows.",
      "The design question is whether the player can switch between these jobs without making the listener manage completion flags, queues and storage. In CarPlay the distinction matters even more: routine choices should require little attention, and any complex recovery or configuration should wait until the vehicle is parked."
    ]
  ],
  [
    "Four apps against the same expectation",
    [
      "I have used Overcast, Apple Podcasts, Spotify and YouTube Music. The family experience above is firsthand; the findings below are an initial documentation review, not a claim that I have reproduced identical failures in every app. The useful comparison is not which app has the most settings, but which lets me play an old episode and continue in story order with the least work.",
      "Overcast — A dedicated podcast player with custom playlist ordering and streaming support, as documented in its App Store release notes. Those are useful building blocks. The question is whether a playlist can act like a persistent season, including completed episodes, and whether that same experience is available on CarPlay without having to reset episode history. My exact app configuration and reproduction steps still need documenting.",
      "Apple Podcasts — Apple's iPhone guide documents show-specific playback ordering, with the remaining episodes played in that order when starting from the show page. It also documents controls for hiding completed episodes and removing played downloads. This is promising: some of the proposed behavior is already configurable. The remaining question is whether a parent can reach the full series and replay it predictably from CarPlay, and whether the settings are easy enough to discover and maintain.",
      "Spotify — Spotify documents adding individual podcast episodes to the queue and downloading them. Those tools can help assemble a listening session, but manually queuing episodes is not the same job as selecting track three of an album. A Spotify Community discussion also reports a mismatch between the sort order of a podcast list and subsequent playback. That is a reported issue, not a verified current iPhone or CarPlay result. I would compare Spotify's own music-album experience with its podcast experience.",
      "YouTube Music — Google's iPhone documentation supports downloading individual podcast episodes but says whole-show downloads and offline mixtapes are unavailable for podcasts. That is a documented difference between music and podcast management. Google also documents CarPlay podcast playback. Whether browsing and replaying older episodes in sequence works smoothly still needs an in-car test.",
      "These observations do not establish that every app fails every task. In particular, a setting that already solves a task is a positive finding; the design question then becomes how discoverable and usable it is in the car."
    ]
  ],
  [
    "The benchmark: start anywhere, continue from there",
    [
      "I would use the same available show and entitlement wherever possible, with two seasons and a mix of played, unplayed, partially played and not-downloaded episodes. Record app versions, settings, account differences and CarPlay availability; compare defaults and the best supported configuration.",
      "Task one: choose an older completed episode and play it from the beginning. Task two: let the next two episodes play in story order even if already completed. Task three: jump to a different season and then return to the original one without rewriting history. Task four: start an entitled episode that was not downloaded, with connectivity available. Task five: retain selected episodes or a season for an offline trip and replay them without unexpected eviction.",
      "For each task, record completion, interactions, navigation depth, the actual next episode, any prerequisite configuration and whether the phone is needed. Keep screenshots of the starting state and outcome. All CarPlay testing would happen while parked. A missing entitlement or unavailable catalog item is not the same as an interface hiding playable content."
    ]
  ],
  [
    "Story Mode: a setting inside the apps we already use",
    [
      "I would add a per-show playback mode, called Story Mode here, to the existing app. A playlist or season-based collection could deliver the same experience if it meets the same requirements. This is not a proposal to build another podcast app.",
      "Browse: show every accessible episode, including completed ones, in a stable season and episode order. Use publisher sequence metadata where available, and a predictable fallback otherwise. Completion can be shown as information but should not exclude content.",
      "Play: choosing any episode starts a new sequential session at that episode. For a completed episode, default to the beginning; for a partially played one, offer a clear resume or restart choice. The queue includes previously played episodes and follows the chosen season. At the end, stop or continue to the next season according to a clear setting rather than unexpectedly switching to unrelated content.",
      "Stream: an authorized episode that is not downloaded should still play on demand when connectivity and the service allow it. Do not require the parent to pre-download a season, reset played flags or manually assemble a queue. Offline is a separate state, with a clear explanation if playback is not possible.",
      "Keep: let the listener retain individual episodes or a season for offline use within storage and service limits. Completion by itself should never remove explicitly retained audio. Storage and download preferences remain independent of playback history.",
      "Switch: let me jump directly from season one to season two or back to a favorite. The previous session remains recoverable; selecting another episode does not mark the rest of the collection played or unplayed. Recent listening positions or named family sessions would make a future cross-parent handoff easier, but basic replay must not depend on synchronized accounts."
    ]
  ],
  [
    "What this should feel like in the car",
    [
      "Mom's car is listening to season two. Dad's car is listening to season one. The kids ask for season one, episode five. In either car the intended flow is the same: open the show, select the season, select episode five. Episodes six and seven follow. If the kids change their minds and request episode two, select it and continue from there. No episode status changes or queue maintenance are required.",
      "On the phone, expose the per-show mode and offline preferences where the listener can configure them safely. On CarPlay, prioritize a short path from familiar show to season and episode, with recognizable titles and numbers. Where supported, surface recent positions and voice selection. The exact presentation needs validation against CarPlay templates and restrictions; it is not a claim about currently available controls.",
      "The target is not to encourage more interaction while driving. It is to eliminate unnecessary interaction, keep complex tasks off the driving interface, and make routine choices predictable."
    ]
  ],
  [
    "The engineering model behind the experience",
    [
      "Treat catalog order, access rights, historical completion, session position, queue generation and download retention as separate concerns. In feed mode, completion may be used to filter a list or generate a queue. In Story Mode it does not determine visibility or the next episode. Playback still respects entitlement, explicit queue edits, connectivity and storage constraints.",
      "Switching modes should preserve history and explicit download choices. Replaying an episode should not erase a different session's position. A failed stream should not erase the user's selection or silently mark it complete. These are behavioral contracts that could be tested independently of the interface.",
      "Start with a single-device, per-show mode. Add optional shared or named family listening sessions only after the basic workflow works. That preserves the existing feed experience without requiring a migration or a new app."
    ]
  ],
  [
    "What I would measure",
    [
      "I would compare the four players and a proposed phone and CarPlay prototype against the same tasks. Measure completion rate, interactions, time to playback, unexpected queue outcomes, how often a phone is needed, and whether switching seasons or replaying loses a previous position. Parent feedback should establish whether the model matches their expectations. No results have been measured yet.",
      "The goal is simple: if the children ask for a story they can access, the parent should be able to play it as naturally as a track on an album. A podcast is not always a backlog to clear. Sometimes it is a collection worth returning to.",
      "This is an independent design proposal. The next iteration needs controlled app-specific findings, screenshots and wireframes, rather than unsupported claims about what each platform cannot do."
    ]
  ]
]

const sources: [string, string][] = [
  [
    "Overcast — App Store release history",
    "https://apps.apple.com/us/app/overcast-podcast-app/id888422857"
  ],
  [
    "Apple — Organize your podcast library on iPhone",
    "https://support.apple.com/en-me/guide/iphone/iph4003ecb12/ios"
  ],
  [
    "Apple — Download and delete episodes",
    "https://support.apple.com/en-ie/102243"
  ],
  [
    "Spotify — Podcasts and shows",
    "https://support.spotify.com/sb/article/podcasts-and-shows/"
  ],
  [
    "Spotify Community — Playback order discussion (user reports)",
    "https://community.spotify.com/forum/en/discussion/comment/6675633"
  ],
  [
    "YouTube Music — Offline listening on iPhone and iPad",
    "https://support.google.com/youtubemusic/answer/6313535?co=GENIE.Platform%3DiOS&hl=en"
  ],
  [
    "YouTube Music — CarPlay and other devices",
    "https://support.google.com/youtubemusic/answer/9231765?co=GENIE.Platform%3DAndroid&hl=en"
  ]
]

export default function PodcastStoryModePage() {
  return (
    <SiteShell>
      <Box component="article">
        <Stack spacing={{ xs: 7, md: 10 }}>
          <Box component="header">
            <Button href={withBasePath('/#projects')} startIcon={<ArrowBackIcon />} sx={{ mb: 4 }}>Back to projects</Button>
            <Stack spacing={3}>
              <Typography variant="overline">Mobile and in-car UX · Draft case study</Typography>
              <Typography variant="h1">Podcasts should be as easy to replay as an album.</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760 }}>
                Designing for family listening in CarPlay, without asking families to manage a podcast feed.
              </Typography>
            </Stack>
          </Box>
          {sections.map(([title, paragraphs], index) => (
            <Box component="section" key={title} id={`section-${index + 1}`} sx={{ scrollMarginTop: 24 }}>
              <Stack spacing={3}>
                <SectionHeading title={title} />
                {paragraphs.map(paragraph => (
                  <Typography key={paragraph} variant="body1" sx={{ maxWidth: 760 }}>{paragraph}</Typography>
                ))}
              </Stack>
            </Box>
          ))}
          <Box component="section" id="sources">
            <Stack spacing={2}>
              <SectionHeading title="Sources for the initial competitive review" />
              <Typography variant="body2" color="text.secondary">Documentation consulted December 3, 2026. These sources establish documented features, not the results of a controlled CarPlay test.</Typography>
              {sources.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </Stack>
          </Box>
        </Stack>
      </Box>
    </SiteShell>
  )
}
