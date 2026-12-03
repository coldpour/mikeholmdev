import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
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
    "I want to play a story, not manage a feed",
    [
      "My kids listen to serialized stories in the car. Shows like Molly of Denali and Keyshawn Solves It are entertainment they return to, not news they need to catch up on. Sometimes they ask for a favorite episode. Sometimes they want to continue a season from wherever they left off with their other parent.",
      "Imagine that we finished episodes one through three of season two in one car, but last listened to episode four of season one in the other. I want to select the requested episode and have the story continue. Instead, I have encountered played episodes being hidden, downloads being removed and queues that favor new material. In some cases I have had to mark old episodes unplayed to make them usable again.",
      "The cost is not just inconvenience. In a car, every extra decision competes with attention. I want to prepare listening on my phone while parked and make routine playback choices with minimal interaction through CarPlay."
    ]
  ],
  [
    "Two different jobs for the same content",
    [
      "A feed is useful when I want to keep up with new releases. Played status helps me clear a backlog, and automatic deletion saves storage. Those are sensible defaults for that job.",
      "A story collection has a different lifecycle. When I choose track three on an album, I expect track four to follow, whether or not I have heard it before. Listening to a track does not remove it from the album. I want that same predictable behavior for a podcast season.",
      "The problem is not the podcast distribution format itself. It is the coupling of completion, visibility, downloads and queue eligibility. A subscription or publisher restriction can also limit access, but an improved playback mode should respect those restrictions rather than ask families to extract or redistribute audio."
    ]
  ],
  [
    "Four apps, one set of tasks",
    [
      "I have used Overcast, Apple Podcasts, Spotify and YouTube Music. This draft starts from my family experience, not a controlled comparative test. I would evaluate the same show, season and entitlement wherever available, record app and OS versions, and test on the phone and in a parked CarPlay session.",
      "Overcast: examine played-episode visibility, playlist eligibility and automatic download or deletion rules. Apple Podcasts: examine serial-show ordering, played filters, downloads and the queue. Spotify: examine the difference between album and podcast playback, episode lists and queue behavior. YouTube Music: examine podcast library and episode navigation, sequential playback and offline availability.",
      "For each app I would record the default behavior and the best supported configuration, including what already works well. I would distinguish an unavailable episode from an episode that is merely hidden, and distinguish a publisher limitation from a player decision. App-specific findings, screenshots and interaction counts are pending verification."
    ]
  ],
  [
    "The tasks that matter",
    [
      "Find a previously completed episode in an older season. Start it from the beginning and let the next two episodes play, including previously completed ones. Switch to another season and return to the earlier session. Repeat a favorite without clearing listening history. Prepare a season for offline travel and verify that playback does not remove the retained downloads.",
      "For each task, record completion, taps, navigation depth, unexpected queue changes, required settings changes and whether the phone is needed. Use the same starting state and record differences in catalog availability. No testing while driving."
    ]
  ],
  [
    "A better playback mode, not another app",
    [
      "I would add an opt-in Story Mode to the existing show settings. The familiar album behavior becomes the default for that show while the rest of the podcast library keeps its current behavior.",
      "All entitled episodes remain visible, grouped by season and ordered by publisher sequence when available. Selecting an episode starts a sequential queue from that episode; completion history does not exclude later episodes. Explicit Play from beginning and Resume actions distinguish replay from continuation.",
      "Downloads are a separate policy: stream, retain selected episodes, or keep a season available offline within a storage budget. Completion alone never evicts a retained episode. Missing or restricted audio remains clearly identified, and the app offers an appropriate recovery action on the phone.",
      "On the phone, show settings expose the mode and offline policy. On CarPlay, a concise show and season list leads to episodes with recognizable numbers and titles. Resume and replay are direct actions where supported by the platform templates; complex settings stay on the phone. I would validate the design against CarPlay constraints before implementation."
    ]
  ],
  [
    "Separate the state that serves different purposes",
    [
      "The catalog determines which episodes exist and their sequence. Entitlement determines which can be played. History records completion and progress. Offline policy determines retention. Queue generation uses the selected episode, mode and catalog order, not completion status in Story Mode.",
      "Switching modes should preserve history and explicit download choices. A missing episode should be explained rather than silently disappearing; a playback failure should not erase the selected session. If sequence metadata is missing, use a documented fallback and allow correction on the phone.",
      "Shared family sessions could be a later enhancement: named listening positions or an explicit handoff between parents, without overwriting another session. The first release should solve replay and sequential navigation even on a single device."
    ]
  ],
  [
    "What I would validate next",
    [
      "The design hypothesis is that separating these concerns reduces the effort of replaying a story without degrading the existing feed experience. I would compare the four apps with the proposed flow, then test a prototype with parents using representative tasks while parked.",
      "Success means finding and playing the requested episode, continuing in the expected order, preserving history and retaining chosen offline content. Measure task completion, interactions, time to playback, unexpected queue outcomes and reliance on the phone. These are proposed measures, not measured results.",
      "Next iteration: capture comparable screenshots, complete the competitive audit, and produce phone and CarPlay wireframes. This is an independent design proposal, not a shipped feature or a claim of affiliation with any of the four platforms."
    ]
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
        </Stack>
      </Box>
    </SiteShell>
  )
}
