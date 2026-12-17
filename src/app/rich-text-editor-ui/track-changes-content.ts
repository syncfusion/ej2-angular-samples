export const TRACK_CHANGES_CONTENT = {
  type: "document",
  schemaVersion: 1,
  attrs: {},
  children: [
    {
      type: "heading",
      attrs: {
        level: 3,
        align: "center",
        trackedAttr_align: "{\"changeId\":\"tc-4u3344r11-n-mx7ccrxz\",\"author\":\"selma-rose\",\"capturedAt\":1796289441911,\"original\":null}"
      },
      children: [
        {
          type: "text",
          text: "Track Changes",
          attrs: {},
          children: [],
          marks: []
        }
      ],
      marks: []
    },
    {
      type: "paragraph",
      attrs: {},
      children: [
        {
          type: "text",
          text: "The Rich Text Editor is a WYSIWYG editor that creates and edits content",
          attrs: {},
          children: [],
          marks: []
        },
        {
          type: "text",
          text: " in place",
          attrs: {},
          children: [],
          marks: [
            {
              type: "trackedInsertion",
              attrs: {
                changeId: "tc-4u3344r11-1-mx7ccr7u",
                author: "selma-rose",
                capturedAt: 1796289440969,
                resolution: "",
                groupId: ""
              }
            }
          ]
        },
        {
          type: "text",
          text: " and returns valid HTML markup.",
          attrs: {},
          children: [],
          marks: []
        }
      ],
      marks: []
    },
    {
      type: "paragraph",
      attrs: {},
      children: [
        {
          type: "text",
          text: "Track Changes records every insertion, deletion and format change ",
          attrs: {},
          children: [],
          marks: []
        },
        {
          type: "text",
          text: "with its author, ",
          attrs: {},
          children: [],
          marks: [
            {
              type: "trackedDeletion",
              attrs: {
                changeId: "tc-8w3s5vs6t-1-mx7ccsd2",
                author: "maria",
                capturedAt: 1796289442454,
                resolution: "",
                groupId: ""
              }
            }
          ]
        },
        {
          type: "text",
          text: "so ",
          attrs: {},
          children: [],
          marks: []
        },
        {
          type: "text",
          text: "reviewers",
          attrs: {},
          children: [],
          marks: [
            {
              type: "italic",
              attrs: {}
            },
            {
              type: "trackedFormat",
              attrs: {
                changeId: "tc-8w3s5vs6t-5-mx7ccsj1",
                author: "maria",
                capturedAt: 1796289442669,
                resolution: "",
                markType: "italic",
                action: "added",
                originalAttrs: "",
                proposedAttrs: "{\"inlineStyles\":null}"
              }
            }
          ]
        },
        {
          type: "text",
          text: " can ",
          attrs: {},
          children: [],
          marks: []
        },
        {
          type: "text",
          text: "accept or discard",
          attrs: {},
          children: [],
          marks: [
            {
              type: "bold",
              attrs: {}
            },
            {
              type: "trackedFormat",
              attrs: {
                changeId: "tc-4u3344r11-m-mx7ccrfd",
                author: "selma-rose",
                capturedAt: 1796289441241,
                resolution: "",
                markType: "bold",
                action: "added",
                originalAttrs: "",
                proposedAttrs: "{\"inlineStyles\":null}"
              }
            }
          ]
        },
        {
          type: "text",
          text: " each change.",
          attrs: {},
          children: [],
          marks: []
        }
      ],
      marks: []
    },
    {
      type: "bulletList",
      attrs: {
        listStyleType: "disc"
      },
      children: [
        {
          type: "listItem",
          attrs: {},
          children: [
            {
              type: "paragraph",
              attrs: {},
              children: [
                {
                  type: "text",
                  text: "Type, ",
                  attrs: {},
                  children: [],
                  marks: []
                },
                {
                  type: "text",
                  text: "delete or bold",
                  attrs: {},
                  children: [],
                  marks: [
                    {
                      type: "trackedDeletion",
                      attrs: {
                        changeId: "tc-8xxy0qsq2-3-mx7ccsw8",
                        author: "camden-kate",
                        capturedAt: 1796289443144,
                        resolution: "",
                        groupId: "grp-tc-8xxy0qsq2-1-mx7ccsw8"
                      }
                    }
                  ]
                },
                {
                  type: "text",
                  text: "remove or bold",
                  attrs: {},
                  children: [],
                  marks: [
                    {
                      type: "trackedInsertion",
                      attrs: {
                        changeId: "tc-8xxy0qsq2-2-mx7ccsw8",
                        author: "camden-kate",
                        capturedAt: 1796289443144,
                        resolution: "",
                        groupId: "grp-tc-8xxy0qsq2-1-mx7ccsw8"
                      }
                    }
                  ]
                },
                {
                  type: "text",
                  text: " some text to record changes.",
                  attrs: {},
                  children: [],
                  marks: []
                }
              ],
              marks: []
            }
          ],
          marks: []
        },
        {
          type: "listItem",
          attrs: {
            trackedBlock: "{\"changeId\":\"tc-8xxy0qsq2-y-mx7cct4m\",\"author\":\"camden-kate\",\"capturedAt\":1796289443446,\"kind\":\"split\",\"depth\":2}"
          },
          children: [
            {
              type: "paragraph",
              attrs: {},
              children: [
                {
                  type: "text",
                  text: "Use the Read-only checkbox to lock the document for review.",
                  attrs: {},
                  children: [],
                  marks: [
                    {
                      type: "trackedInsertion",
                      attrs: {
                        changeId: "tc-8xxy0qsq2-11-mx7cct53",
                        author: "camden-kate",
                        capturedAt: 1796289443463,
                        resolution: "",
                        groupId: ""
                      }
                    }
                  ]
                }
              ],
              marks: []
            }
          ],
          marks: []
        },
        {
          type: "listItem",
          attrs: {},
          children: [
            {
              type: "paragraph",
              attrs: {},
              children: [
                {
                  type: "text",
                  text: "Switch the user and edit again to see changes by several authors.",
                  attrs: {},
                  children: [],
                  marks: [
                    {
                      type: "trackedDeletion",
                      attrs: {
                        changeId: "tc-8w3s5vs6t-6-mx7ccspg",
                        author: "maria",
                        capturedAt: 1796289442900,
                        resolution: "",
                        groupId: ""
                      }
                    }
                  ]
                }
              ],
              marks: []
            }
          ],
          marks: []
        }
      ],
      marks: []
    },
    {
      type: "heading",
      attrs: {
        level: 3
      },
      children: [
        {
          type: "text",
          text: "Review workflow",
          attrs: {},
          children: [],
          marks: []
        }
      ],
      marks: []
    },
    {
      type: "paragraph",
      attrs: {},
      children: [
        {
          type: "text",
          text: "Every edit shows as a pending change with its author. Open the Changes panel to review the cards in order.",
          attrs: {},
          children: [],
          marks: []
        }
      ],
      marks: []
    },
    {
      type: "callout",
      attrs: {
        variant: "info"
      },
      children: [
        {
          type: "paragraph",
          attrs: {},
          children: [
            {
              type: "text",
              text: "Pending changes stay in the document until someone accepts or discards them.",
              attrs: {},
              children: [],
              marks: []
            }
          ],
          marks: []
        }
      ],
      marks: []
    },
    {
      type: "blockquote",
      attrs: {},
      children: [
        {
          type: "paragraph",
          attrs: {},
          children: [
            {
              type: "text",
              text: "Accepting a change keeps the text. Discarding a change puts back the text that was there before.",
              attrs: {},
              children: [],
              marks: []
            }
          ],
          marks: []
        }
      ],
      marks: []
    },
    {
      type: "paragraph",
      attrs: {},
      children: [
        {
          type: "text",
          text: "Review the cards in the Changes panel, then accept or discard each change.",
          attrs: {},
          children: [],
          marks: []
        }
      ],
      marks: []
    }
  ],
  marks: []
} as any;
