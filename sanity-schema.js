// NAACP Saint Lucie County Branch - Sanity CMS Schema
// Copy this file into your Sanity project's schema folder
// This schema supports: Leadership Team, Standing Committees, Past Presidents, Events, and News content

export default [
  // ===========================================
  // LEADERSHIP & ORGANIZATION
  // ===========================================
  
  // Executive Board/Leadership Team
  {
    name: 'executiveBoard',
    title: 'Executive Board',
    type: 'document',
    icon: () => '👥',
    fields: [
      {
        name: 'position',
        title: 'Position',
        type: 'string',
        validation: Rule => Rule.required(),
        options: {
          list: [
            {title: 'President', value: 'president'},
            {title: '1st Vice President', value: 'first-vice-president'},
            {title: '2nd Vice President', value: 'second-vice-president'},
            {title: 'Secretary', value: 'secretary'},
            {title: 'Treasurer', value: 'treasurer'},
            {title: 'Assistant Secretary', value: 'assistant-secretary'},
            {title: 'Assistant Treasurer', value: 'assistant-treasurer'},
            {title: 'Chaplain', value: 'chaplain'},
            {title: 'Sergeant at Arms', value: 'sergeant-at-arms'}
          ]
        }
      },
      {
        name: 'name',
        title: 'Full Name',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'initials',
        title: 'Initials',
        type: 'string',
        description: 'Used for avatar display (e.g., "LFB")',
        validation: Rule => Rule.max(5)
      },
      {
        name: 'email',
        title: 'Official Email',
        type: 'email',
        validation: Rule => Rule.required()
      },
      {
        name: 'tenure',
        title: 'Tenure',
        type: 'string',
        description: 'e.g., "Since 2024" or "2020-2024"'
      },
      {
        name: 'description',
        title: 'Role Description',
        type: 'text',
        validation: Rule => Rule.required()
      },
      {
        name: 'photo',
        title: 'Profile Photo',
        type: 'image',
        options: {
          hotspot: true
        }
      },
      {
        name: 'displayOrder',
        title: 'Display Order',
        type: 'number',
        description: 'Order to display on the page (1 = first)',
        validation: Rule => Rule.required().min(1)
      },
      {
        name: 'isActive',
        title: 'Currently Active',
        type: 'boolean',
        initialValue: true
      }
    ],
    orderings: [
      {
        title: 'Display Order',
        name: 'displayOrder',
        by: [{field: 'displayOrder', direction: 'asc'}]
      }
    ],
    preview: {
      select: {
        title: 'name',
        subtitle: 'position',
        media: 'photo'
      }
    }
  },

  // Standing Committees
  {
    name: 'standingCommittee',
    title: 'Standing Committees',
    type: 'document',
    icon: () => '🏛️',
    fields: [
      {
        name: 'name',
        title: 'Committee Name',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'chair',
        title: 'Committee Chair',
        type: 'string',
        description: 'Leave empty if no chair is currently assigned'
      },
      {
        name: 'coChair',
        title: 'Co-Chair (Optional)',
        type: 'string'
      },
      {
        name: 'description',
        title: 'Committee Description',
        type: 'text',
        validation: Rule => Rule.required()
      },
      {
        name: 'icon',
        title: 'Icon',
        type: 'string',
        description: 'Lucide React icon name (e.g., "Shield", "Users", "Scale")',
        options: {
          list: [
            {title: 'Shield (Armed Forces/Veterans)', value: 'Shield'},
            {title: 'Megaphone (Communications)', value: 'Megaphone'},
            {title: 'Users (Community)', value: 'Users'},
            {title: 'Building (Economic Development)', value: 'Building'},
            {title: 'GraduationCap (Education)', value: 'GraduationCap'},
            {title: 'Briefcase (Finance)', value: 'Briefcase'},
            {title: 'DollarSign (Freedom Fund)', value: 'DollarSign'},
            {title: 'Heart (Health)', value: 'Heart'},
            {title: 'Hammer (Labor & Industry)', value: 'Hammer'},
            {title: 'FileText (Legal Redress)', value: 'FileText'},
            {title: 'UserPlus (Membership)', value: 'UserPlus'},
            {title: 'Vote (Political Action)', value: 'Vote'},
            {title: 'Scale (Prison Branch)', value: 'Scale'},
            {title: 'Church (Religious Affairs)', value: 'Church'},
            {title: 'Crown (W.I.N)', value: 'Crown'},
            {title: 'UserCheck (Young Adult)', value: 'UserCheck'},
            {title: 'Baby (Youth)', value: 'Baby'}
          ]
        }
      },
      {
        name: 'isActive',
        title: 'Is Active',
        type: 'boolean',
        description: 'Display this committee on the website',
        initialValue: false
      },
      {
        name: 'contactEmail',
        title: 'Committee Email',
        type: 'email'
      },
      {
        name: 'meetingSchedule',
        title: 'Meeting Schedule',
        type: 'string',
        description: 'e.g., "2nd Tuesday of each month at 7:00 PM"'
      }
    ],
    orderings: [
      {
        title: 'Active First',
        name: 'activeFirst',
        by: [
          {field: 'isActive', direction: 'desc'},
          {field: 'name', direction: 'asc'}
        ]
      }
    ],
    preview: {
      select: {
        title: 'name',
        subtitle: 'chair',
        active: 'isActive'
      },
      prepare({title, subtitle, active}) {
        return {
          title,
          subtitle: subtitle ? `Chair: ${subtitle}` : 'No chair assigned',
          media: active ? '✅' : '⏸️'
        }
      }
    }
  },

  // Past Presidents
  {
    name: 'pastPresident',
    title: 'Past Presidents',
    type: 'document',
    icon: () => '👑',
    fields: [
      {
        name: 'name',
        title: 'Full Name',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'tenure',
        title: 'Years of Service',
        type: 'string',
        description: 'e.g., "2018 - 2023" or "2024 - Present"',
        validation: Rule => Rule.required()
      },
      {
        name: 'achievements',
        title: 'Key Achievements',
        type: 'text',
        description: 'Notable accomplishments during their presidency',
        validation: Rule => Rule.required()
      },
      {
        name: 'photo',
        title: 'Photo',
        type: 'image',
        options: {
          hotspot: true
        }
      },
      {
        name: 'isCurrent',
        title: 'Current President',
        type: 'boolean',
        description: 'Mark as current president (only one should be true)',
        initialValue: false
      },
      {
        name: 'chronologicalOrder',
        title: 'Order (Most Recent First)',
        type: 'number',
        description: 'Order to display (1 = most recent)',
        validation: Rule => Rule.required().min(1)
      }
    ],
    orderings: [
      {
        title: 'Chronological Order',
        name: 'chronological',
        by: [{field: 'chronologicalOrder', direction: 'asc'}]
      }
    ],
    preview: {
      select: {
        title: 'name',
        subtitle: 'tenure',
        media: 'photo',
        current: 'isCurrent'
      },
      prepare({title, subtitle, media, current}) {
        return {
          title: current ? `${title} (Current)` : title,
          subtitle,
          media
        }
      }
    }
  },

  // ===========================================
  // EVENTS MANAGEMENT
  // ===========================================

  // Event Categories
  {
    name: 'eventCategory',
    title: 'Event Categories',
    type: 'document',
    icon: () => '🏷️',
    fields: [
      {
        name: 'name',
        title: 'Category Name',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'description',
        title: 'Description',
        type: 'text'
      },
      {
        name: 'color',
        title: 'Display Color',
        type: 'string',
        options: {
          list: [
            {title: 'Atlantic Blue', value: 'atlantic-blue'},
            {title: 'Golden Sun', value: 'golden-sun'},
            {title: 'Coastal Teal', value: 'coastal-teal'},
            {title: 'Ocean Wave', value: 'ocean-wave'},
            {title: 'Light Sand', value: 'light-sand'}
          ]
        }
      }
    ],
    preview: {
      select: {
        title: 'name',
        subtitle: 'description'
      }
    }
  },

  // Calendar Events
  {
    name: 'calendarEvent',
    title: 'Calendar Events',
    type: 'document',
    icon: () => '📅',
    fields: [
      {
        name: 'title',
        title: 'Event Title',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {
          source: 'title',
          maxLength: 96
        },
        validation: Rule => Rule.required()
      },
      {
        name: 'description',
        title: 'Event Description',
        type: 'text',
        validation: Rule => Rule.required()
      },
      {
        name: 'date',
        title: 'Event Date',
        type: 'datetime',
        validation: Rule => Rule.required()
      },
      {
        name: 'endDate',
        title: 'End Date (Optional)',
        type: 'datetime',
        description: 'For multi-day events'
      },
      {
        name: 'location',
        title: 'Event Location',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'address',
        title: 'Full Address',
        type: 'text',
        description: 'Complete address for mapping/directions'
      },
      {
        name: 'category',
        title: 'Event Category',
        type: 'reference',
        to: [{type: 'eventCategory'}],
        validation: Rule => Rule.required()
      },
      {
        name: 'tags',
        title: 'Tags',
        type: 'array',
        of: [{type: 'string'}],
        options: {
          layout: 'tags'
        }
      },
      {
        name: 'capacity',
        title: 'Event Capacity',
        type: 'string',
        description: 'e.g., "50", "Unlimited", "100 attendees"'
      },
      {
        name: 'currentRSVPs',
        title: 'Current RSVPs',
        type: 'number',
        description: 'Current number of registered attendees',
        initialValue: 0
      },
      {
        name: 'contactInfo',
        title: 'Contact Information',
        type: 'text',
        description: 'Contact details for event inquiries'
      },
      {
        name: 'contactEmail',
        title: 'Contact Email',
        type: 'email'
      },
      {
        name: 'rsvpRequired',
        title: 'RSVP Required',
        type: 'boolean',
        initialValue: false
      },
      {
        name: 'isPublic',
        title: 'Public Event',
        type: 'boolean',
        description: 'Display on public calendar',
        initialValue: true
      },
      {
        name: 'isFeatured',
        title: 'Featured Event',
        type: 'boolean',
        description: 'Highlight this event',
        initialValue: false
      },
      {
        name: 'eventImage',
        title: 'Event Image',
        type: 'image',
        options: {
          hotspot: true
        }
      },
      {
        name: 'additionalDetails',
        title: 'Additional Details',
        type: 'array',
        of: [{type: 'block'}],
        description: 'Rich text for detailed event information'
      }
    ],
    orderings: [
      {
        title: 'Event Date',
        name: 'eventDate',
        by: [{field: 'date', direction: 'asc'}]
      }
    ],
    preview: {
      select: {
        title: 'title',
        subtitle: 'location',
        date: 'date',
        media: 'eventImage'
      },
      prepare({title, subtitle, date, media}) {
        return {
          title,
          subtitle: `${new Date(date).toLocaleDateString()} - ${subtitle}`,
          media
        }
      }
    }
  },

  // Recurring Events
  {
    name: 'recurringEvent',
    title: 'Recurring Events',
    type: 'document',
    icon: () => '🔄',
    fields: [
      {
        name: 'title',
        title: 'Event Title',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'description',
        title: 'Description',
        type: 'text',
        validation: Rule => Rule.required()
      },
      {
        name: 'schedule',
        title: 'Recurring Schedule',
        type: 'string',
        description: 'e.g., "4th Thursday of each month at 7:00 PM"',
        validation: Rule => Rule.required()
      },
      {
        name: 'location',
        title: 'Location',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'contactInfo',
        title: 'Contact Information',
        type: 'text'
      },
      {
        name: 'isActive',
        title: 'Currently Active',
        type: 'boolean',
        initialValue: true
      }
    ],
    preview: {
      select: {
        title: 'title',
        subtitle: 'schedule',
        active: 'isActive'
      },
      prepare({title, subtitle, active}) {
        return {
          title: active ? title : `${title} (Inactive)`,
          subtitle
        }
      }
    }
  },

  // ===========================================
  // NEWS & CONTENT MANAGEMENT
  // ===========================================

  // News Categories
  {
    name: 'newsCategory',
    title: 'News Categories',
    type: 'document',
    icon: () => '📂',
    fields: [
      {
        name: 'name',
        title: 'Category Name',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'description',
        title: 'Description',
        type: 'text'
      },
      {
        name: 'color',
        title: 'Display Color',
        type: 'string',
        options: {
          list: [
            {title: 'Atlantic Blue', value: 'atlantic-blue'},
            {title: 'Golden Sun', value: 'golden-sun'},
            {title: 'Coastal Teal', value: 'coastal-teal'},
            {title: 'Ocean Wave', value: 'ocean-wave'}
          ]
        }
      }
    ],
    preview: {
      select: {
        title: 'name',
        subtitle: 'description'
      }
    }
  },

  // News Articles (Original Content)
  {
    name: 'newsArticle',
    title: 'News Articles',
    type: 'document',
    icon: () => '📰',
    fields: [
      {
        name: 'title',
        title: 'Article Title',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {
          source: 'title',
          maxLength: 96
        },
        validation: Rule => Rule.required()
      },
      {
        name: 'excerpt',
        title: 'Article Excerpt',
        type: 'text',
        description: 'Brief summary for article previews',
        validation: Rule => Rule.required().max(300)
      },
      {
        name: 'content',
        title: 'Article Content',
        type: 'array',
        of: [{type: 'block'}],
        validation: Rule => Rule.required()
      },
      {
        name: 'author',
        title: 'Author',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'publishDate',
        title: 'Publish Date',
        type: 'datetime',
        validation: Rule => Rule.required()
      },
      {
        name: 'category',
        title: 'Category',
        type: 'reference',
        to: [{type: 'newsCategory'}],
        validation: Rule => Rule.required()
      },
      {
        name: 'featuredImage',
        title: 'Featured Image',
        type: 'image',
        options: {
          hotspot: true
        }
      },
      {
        name: 'readTime',
        title: 'Estimated Read Time',
        type: 'string',
        description: 'e.g., "3 min read"'
      },
      {
        name: 'tags',
        title: 'Tags',
        type: 'array',
        of: [{type: 'string'}],
        options: {
          layout: 'tags'
        }
      },
      {
        name: 'isPublished',
        title: 'Published',
        type: 'boolean',
        initialValue: false
      },
      {
        name: 'isFeatured',
        title: 'Featured Article',
        type: 'boolean',
        description: 'Display as featured story',
        initialValue: false
      }
    ],
    orderings: [
      {
        title: 'Publish Date (Newest First)',
        name: 'publishDate',
        by: [{field: 'publishDate', direction: 'desc'}]
      }
    ],
    preview: {
      select: {
        title: 'title',
        subtitle: 'author',
        date: 'publishDate',
        media: 'featuredImage',
        published: 'isPublished'
      },
      prepare({title, subtitle, date, media, published}) {
        return {
          title: published ? title : `${title} (Draft)`,
          subtitle: `${subtitle} - ${new Date(date).toLocaleDateString()}`,
          media
        }
      }
    }
  },

  // External News Links
  {
    name: 'externalNews',
    title: 'External News Links',
    type: 'document',
    icon: () => '🔗',
    fields: [
      {
        name: 'title',
        title: 'Article Title',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'excerpt',
        title: 'Article Excerpt',
        type: 'text',
        description: 'Brief summary of the external article',
        validation: Rule => Rule.required().max(300)
      },
      {
        name: 'externalUrl',
        title: 'External URL',
        type: 'url',
        validation: Rule => Rule.required()
      },
      {
        name: 'source',
        title: 'News Source',
        type: 'string',
        description: 'e.g., "CNN", "Tampa Bay Times", "Washington Post"',
        validation: Rule => Rule.required()
      },
      {
        name: 'author',
        title: 'Original Author',
        type: 'string'
      },
      {
        name: 'publishDate',
        title: 'Original Publish Date',
        type: 'datetime',
        validation: Rule => Rule.required()
      },
      {
        name: 'curatedDate',
        title: 'Date Added to Our Site',
        type: 'datetime',
        initialValue: () => new Date().toISOString()
      },
      {
        name: 'category',
        title: 'Category',
        type: 'reference',
        to: [{type: 'newsCategory'}],
        validation: Rule => Rule.required()
      },
      {
        name: 'readTime',
        title: 'Estimated Read Time',
        type: 'string',
        description: 'e.g., "5 min read"'
      },
      {
        name: 'tags',
        title: 'Tags',
        type: 'array',
        of: [{type: 'string'}],
        options: {
          layout: 'tags'
        }
      },
      {
        name: 'isRelevant',
        title: 'Currently Relevant',
        type: 'boolean',
        description: 'Display this link on the website',
        initialValue: true
      },
      {
        name: 'curatorNotes',
        title: 'Curator Notes',
        type: 'text',
        description: 'Internal notes about why this article was curated'
      }
    ],
    orderings: [
      {
        title: 'Date Added (Newest First)',
        name: 'curatedDate',
        by: [{field: 'curatedDate', direction: 'desc'}]
      }
    ],
    preview: {
      select: {
        title: 'title',
        subtitle: 'source',
        relevant: 'isRelevant'
      },
      prepare({title, subtitle, relevant}) {
        return {
          title: relevant ? title : `${title} (Hidden)`,
          subtitle: `External: ${subtitle}`
        }
      }
    }
  },

  // Press Releases
  {
    name: 'pressRelease',
    title: 'Press Releases',
    type: 'document',
    icon: () => '📢',
    fields: [
      {
        name: 'title',
        title: 'Press Release Title',
        type: 'string',
        validation: Rule => Rule.required()
      },
      {
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {
          source: 'title',
          maxLength: 96
        },
        validation: Rule => Rule.required()
      },
      {
        name: 'excerpt',
        title: 'Executive Summary',
        type: 'text',
        description: 'Brief summary of the press release',
        validation: Rule => Rule.required().max(300)
      },
      {
        name: 'content',
        title: 'Full Press Release',
        type: 'array',
        of: [{type: 'block'}],
        validation: Rule => Rule.required()
      },
      {
        name: 'releaseDate',
        title: 'Release Date',
        type: 'datetime',
        validation: Rule => Rule.required()
      },
      {
        name: 'category',
        title: 'Category',
        type: 'reference',
        to: [{type: 'newsCategory'}],
        validation: Rule => Rule.required()
      },
      {
        name: 'contactPerson',
        title: 'Media Contact Person',
        type: 'string'
      },
      {
        name: 'contactEmail',
        title: 'Media Contact Email',
        type: 'email'
      },
      {
        name: 'contactPhone',
        title: 'Media Contact Phone',
        type: 'string'
      },
      {
        name: 'isPublished',
        title: 'Published',
        type: 'boolean',
        initialValue: false
      },
      {
        name: 'attachments',
        title: 'Attachments',
        type: 'array',
        of: [{type: 'file'}],
        description: 'Additional documents, images, or resources'
      }
    ],
    orderings: [
      {
        title: 'Release Date (Newest First)',
        name: 'releaseDate',
        by: [{field: 'releaseDate', direction: 'desc'}]
      }
    ],
    preview: {
      select: {
        title: 'title',
        date: 'releaseDate',
        published: 'isPublished'
      },
      prepare({title, date, published}) {
        return {
          title: published ? title : `${title} (Draft)`,
          subtitle: `Release: ${new Date(date).toLocaleDateString()}`
        }
      }
    }
  }
]

// Additional Configuration for Sanity Studio
// Add this to your sanity.config.js file:

/*
import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {visionTool} from '@sanity/vision'
import schema from './schemas/schema'

export default defineConfig({
  name: 'naacp-slc',
  title: 'NAACP Saint Lucie County',
  
  projectId: 'your-project-id',
  dataset: 'production',
  
  plugins: [
    deskTool({
      structure: (S) =>
        S.list()
          .title('NAACP Content Management')
          .items([
            // Leadership & Organization
            S.listItem()
              .title('Leadership & Organization')
              .child(
                S.list()
                  .title('Leadership & Organization')
                  .items([
                    S.listItem()
                      .title('Executive Board')
                      .schemaType('executiveBoard')
                      .child(S.documentTypeList('executiveBoard').title('Executive Board')),
                    S.listItem()
                      .title('Standing Committees')
                      .schemaType('standingCommittee')
                      .child(S.documentTypeList('standingCommittee').title('Standing Committees')),
                    S.listItem()
                      .title('Past Presidents')
                      .schemaType('pastPresident')
                      .child(S.documentTypeList('pastPresident').title('Past Presidents'))
                  ])
              ),
            
            // Events
            S.listItem()
              .title('Events Management')
              .child(
                S.list()
                  .title('Events Management')
                  .items([
                    S.listItem()
                      .title('Calendar Events')
                      .schemaType('calendarEvent')
                      .child(S.documentTypeList('calendarEvent').title('Calendar Events')),
                    S.listItem()
                      .title('Recurring Events')
                      .schemaType('recurringEvent')
                      .child(S.documentTypeList('recurringEvent').title('Recurring Events')),
                    S.listItem()
                      .title('Event Categories')
                      .schemaType('eventCategory')
                      .child(S.documentTypeList('eventCategory').title('Event Categories'))
                  ])
              ),
            
            // News & Content
            S.listItem()
              .title('News & Content')
              .child(
                S.list()
                  .title('News & Content')
                  .items([
                    S.listItem()
                      .title('News Articles')
                      .schemaType('newsArticle')
                      .child(S.documentTypeList('newsArticle').title('News Articles')),
                    S.listItem()
                      .title('External News Links')
                      .schemaType('externalNews')
                      .child(S.documentTypeList('externalNews').title('External News')),
                    S.listItem()
                      .title('Press Releases')
                      .schemaType('pressRelease')
                      .child(S.documentTypeList('pressRelease').title('Press Releases')),
                    S.listItem()
                      .title('News Categories')
                      .schemaType('newsCategory')
                      .child(S.documentTypeList('newsCategory').title('News Categories'))
                  ])
              )
          ])
    }),
    visionTool()
  ],
  
  schema: {
    types: schema,
  },
})
*/