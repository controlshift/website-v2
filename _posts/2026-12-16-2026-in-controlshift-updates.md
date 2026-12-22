---
layout: post
author: kristy
featured_image: /img/uploads/product-collage.png
image: /img/uploads/product-collage.png
title: 2026 in ControlShift Updates!
date: 2026-12-16T10:31:00.000-05:00
---
2026 – what a year it's been! This year asked a lot of organizers, and you delivered. Throughout the year, we watched our organizations run campaigns of every size, from national pushes that drew huge numbers of signatures to hyper-local petitions that won important changes in a single community. Organizations mobilized supporters through various elections around the world and kept building the grassroots energy and local groups that turned up week after week.

At ControlShift, we were also hard at work improving the tools available to our customers with the goal of making it easier for you to do your work, while also increasing the impacts of your organizing. We wanted to take a look back at the features and improvements we've rolled out in the last year and highlight a few of the most important changes. 

## Recurring and Repeating Events
One of our larger feature sets from the last year is related to repeating and recurring events. Before this year, all events were one-off events that were individually created every time. This meant that even for regularly scheduled events, the host would need to create each event individually. 

Now we've simplified this process for every host. For hosts who are not group organizers, org admins, or partner admins, we've added repeating events. When the repeating event option is chosen, we'll automatically email the host after their event ends, prompting them to create their next event. The event creation form will have the same settings as their just-ended event. While these events still require moderation, we've made it easier and faster for these hosts to get their events submitted and on the map. 

Group organizers, partner admins, and org admins also now have access to full recurring events. These events are created in batches, with prompts to renew the series ensuring that your event lookup pages don't include orphaned events. Org admins can now also create fixed-length series, which do not require renewals. 

The creators of recurring events have special pages to manage their event series, with the ability to update information about all events in the series at the same time. For attendees of the series, we'll automatically invite them to the next event in the series – ensuring that each event has as many attendees as possible. We've also added subscription buttons to the series lookup page, which allows users to subscribe to the series and receive automatic event invitations and updates in their calendar app or Google Calendar.  

![The recurring event series page ](/img/uploads/demo.controlshiftlabs.com_event_sequences_saturday-social-landscape.png "The recurring event series page ")
<figcaption class="figure-caption">The recurring event series page </figcaption>
<figcaption class="figure-caption" markdown="1">
[Bar Photo](https://unsplash.com/photos/person-sitting-near-wooden-desk-and-shelf-of-bottles-64B6Da0i9N4) by [Mohammad Saifullah](https://unsplash.com/@vessilli) on [Unsplash](https://unsplash.com/)
</figcaption>

We've also made it easy for org admins to manage all series on the site. In addition to updating the basic event details, admins can now also do things like customize the theme, shift settings, custom fields, and the calendar association for all events in the series. 

Interested in learning more about recurring and repeating events? [Check out our blog post for more details](https://www.controlshiftlabs.com/2026/10/07/recurring-events-are-here)

## Other Event Improvements
Beyond our work on recurring and repeating events, we've also rolled out other updates to the events features in our toolset. Some of the highlights include: 

* A new content tab for org admins in the event's admin pages. This page allows admins to quickly update event details and test alternate event titles. 

* We've added support for one-click RSVPs when users receive a petition event invitation email. Because this email will only go to the petition's known signers, we'll use the information from their signature record to speed up the RSVP process.

* We've improved the attendee email process by adding a short delay to the event update emails. If an event is updated multiple times in short succession, the updates will be grouped together into one email. 

* We now allow admins to A/B test different event titles. Admins configure multiple variants and we use a bandit algorithm to automatically send more traffic to the best performing variants.

* We've also improved event waitlist and group membership process for organizations that require email confirmation for actions. 

## Petition Discovery

Within the petitions feature set, we worked to improve the petition discovery experience this year. 

The first improvement was adding petitions to the local organizing map. We think of the local organizing map as a window through which users can easily see opportunities to get involved in their local community. Previously, the map included nearby events and groups. Now, petitions with specific locations will also appear on the map. We've added 'activity score' tracking to these petitions, to ensure that users aren't seeing outdated or irrelevant petitions on the map. The map of petitions is also embeddable, allowing organizations to showcase their work on external sites too.

![Map with petitions](/img/uploads/map-with-petitions.png "Map with petitions")
<figcaption class="figure-caption" markdown="1">
The local organizing map, now with petitions!
</figcaption>

We also overhauled the petition search experience – with a modernized UI and more features available to searchers. People searching for petitions on the site can now filter the results by category, will see matched-word highlights, and see tags for currently trending petitions. We also changed the search rankings to favor recently active campaigns, and we now include a prompt to create new petitions on that page. 

For more information on this search and discovery overhaul, [check out the related blog post](https://www.controlshiftlabs.com/2026/10/27/petition-search-improvements).

## Other Petition Improvements
In addition to the petition discovery improvements, we've released a bunch of other petition-related updates. Here's a roundup: 
* We've tightened the connection between petitions and events by adding a banner to the petition page when there's an upcoming associated event. We're also now automatically posting an update in the petition's timeline section once an event ends. 

* We updated the petition creation flow for effort and landing page petitions, switching them to the same one-field-at-a-time flow that we use for standalone petitions.

* We've made the moderation flow a bit easier by showing a moderation status suggestion to admins in the moderation modal. We've also improved our flagging of inappropriate content and profanity.

![Updates in the moderation modal](https://www.controlshiftlabs.com/img/uploads/llm-moderation.png)

* Users creating new petitions can now ask for help on the title field. When they do, we'll run the text they've already entered into the form through an AI model to provide three suggested titles.

* We now allow admins to A/B test different petition titles. Admins configure multiple variants and we use a bandit algorithm to automatically send more traffic to the best performing variants.

* We ran various A/B tests on the signature form to improve conversions. Floating labels inside the signature form fields is now the default behavior (+.5%) and auto-scrolling the recent signers list became standard (+.35%). Meanwhile we didn't implement a two-column layout on the form (the one-column version is +.29%). 

## Groups
Building on last year's full overhaul of the local group tools, with updates to nearly every member-facing screen, in 2026 we worked to improve the events experience for group members and organizers. Our work on recurring events started within groups, with the aim of making recurring monthly meetings, recurring lobby days, recurring movie nights, etc. easier for group organizers to manage. 

In addition to supporting full recurring events, we also built out management pages for group organizers that allow them to see, update, and manage all of their group's recurring events from one place. 

Other groups-focused updates include: 
* We expanded the group members who receive event invitation emails, now including those who have subscribed to updates from organizers only. 

* We improved the group event RSVP flow for organizations using email confirmations for actions. 

* We restyled the group event invitation email. 

## Partnerships
In partnerships, we rolled out support for 'trusted partners.' These partnerships can be marked (in their partnership settings) as not requiring moderation for the creation of petitions or events. This 'trusted' setting only extends to the admins of that partnership and only when they're creating a petition or event within the partnership itself. When a trusted partner admin creates a petition or event, it will be automatically moderated to 'good' – reducing your moderation burden. 

These trusted partners are also now able to create recurring events within their partnerships, allowing them to further extend their organizing on your platform.  

## Other Platform Improvements
We've also rolled out various updates that don't conform to one of our main categories, including:

* We undertook a large project to update image sizes to make them more consistent throughout the platform. This touched every image type in the platform to make it easier for admins to create and use the perfect image.

* We updated the Messages Inbox for org admins. This included splitting out different types of inbound messages to make the message's context more clear, updating the UI to include more relevant information, and modernizing the displays of messages.

* We rolled out accessibility updates, including adding titles to embeds for screen readers and reduced motion support for animated elements on the signature form. 

* We allowed for more customization of platform emails, including: customizing the subject lines of key petition and event emails; customizing confirmation emails at the petition, event, or calendar level for organizations using confirmation for actions; and customizing the share by email text at the platform and individual event or petition level.

* We refreshed the admin page for blast emails, with support for filters, sorting, and clearer delivery statuses.

### Data
We also improved our APIs throughout the year, including: 
* building out support for looking up actions by Facebook ID (to handle data deletion requests);
* switching to cursor pagination to speed up our largest API endpoints;
* adding a public JSON endpoint for events, which allows organizations to use their events data in new ways outside of ControlShift; and
* richer webhooks with more data included for petitions and events.

We also made various improvements to other platform data: 
* Standardizing postcode formatting on save so that your data is cleaner and more consistent.
* Overhauling the Piwik integration to use Piwik PRO Tag Manager, with custom ControlShift events pushed into the Piwik data layer. 
* Improving our Action Network integration to include syncing a user's preferred language, applying tags, and improving performance by making fewer API calls.

## Looking Ahead to 2027
Each improvement this year came from listening to our organizations about what would help make their work easier and more impactful. Thank you to every customer who shared feedback, joined a test, or told us what was getting in the way.

Want to try any of these features or talk through how they fit into your 2027 organizing plans? [Get in touch with our team](mailto:talk@controlshiftlabs.com). We'd love to hear what you're planning.

P.S. You can check out all of our platform updates, including smaller changes and bug fixes in our [changelog](https://www.controlshiftlabs.com/changelog).

---

Image credits for banner collage:
<figcaption class="figure-caption" markdown="1">
[Three people holding coffee cups](https://unsplash.com/photos/three-person-holding-beverage-cups-6VhPY27jdps) by [Nathan Dumlao](https://unsplash.com/@nate_dumlao) on [Unsplash](https://unsplash.com/) <br/>
[Royal Liver Building](https://unsplash.com/photos/beige-concrete-building-with-two-clocks-under-cloudy-blue-sky-91LFdXy0FA0) by [Conor Samuel](https://unsplash.com/@csbphotography) on [Unsplash](https://unsplash.com/)<br/>
[Whale tale](https://unsplash.com/photos/humpback-whale-tail-breaching-ocean-9JrBiphz0e0) by [Abigail Lynn](https://unsplash.com/@shmabbss) on [Unsplash](https://unsplash.com/)<br />
[Humpback whale fluke](https://unsplash.com/photos/whales-tale-on-water-kkXDhAUnxYI) by [Thomas Lipke](https://unsplash.com/@t_lipke) on [Unsplash](https://unsplash.com/)<br />
[Ocean photo "Meereswellen unter blauem Himmel"](https://unsplash.com/de/fotos/meereswellen-unter-blauem-himmel-opwMTM5aMSA) by [Aaron Huber](https://unsplash.com/de/@aahubs) on [Unsplash](https://unsplash.com/)
</figcaption>
