/* data.js — Dữ liệu bài tập luyện chuyển câu Việt – Anh (156 câu đầy đủ từ tài liệu).
   Nạp trước app.js. Không dùng fetch để tránh lỗi CORS khi mở file://. */
window.EXERCISE_DATA = {
  "meta": {
    "title": "Luyện chuyển câu Việt – Anh theo cấu trúc",
    "version": 2
  },
  "parts": [
    {
      "id": "p1",
      "name": "Phần 1: Thì và diễn tả thời gian",
      "description": "Hiện tại tiếp diễn, tương lai gần, hiện tại hoàn thành, quá khứ tiếp diễn, thói quen quá khứ.",
      "structures": [
        {
          "id": "s01",
          "name": "S + am/is/are + adj",
          "formula": "S + am/is/are + adj",
          "usage": "Diễn tả trạng thái",
          "examples": [
            "I'm tired."
          ]
        },
        {
          "id": "s02",
          "name": "S + am/is/are + V-ing",
          "formula": "S + am/is/are + V-ing",
          "usage": "Đang làm gì",
          "examples": [
            "I'm working."
          ]
        },
        {
          "id": "s03",
          "name": "S + am/is/are going to + V",
          "formula": "S + am/is/are going to + V",
          "usage": "Dự định làm gì",
          "examples": [
            "I'm going to leave."
          ]
        },
        {
          "id": "s04",
          "name": "S + will probably + V",
          "formula": "S + will probably + V",
          "usage": "Có lẽ sẽ làm gì",
          "examples": [
            "I'll probably stay home."
          ]
        },
        {
          "id": "s05",
          "name": "S + have/has + V3",
          "formula": "S + have/has + V3",
          "usage": "Đã làm gì, có liên quan hiện tại",
          "examples": [
            "I've finished."
          ]
        },
        {
          "id": "s06",
          "name": "S + have/has + V3 + for/since",
          "formula": "S + have/has + V3 + for/since + ...",
          "usage": "Đã làm gì kéo dài đến hiện tại. for đi với khoảng thời gian, since đi với mốc thời gian.",
          "examples": [
            "I've lived here for 2 years.",
            "I've worked here since 2020."
          ]
        },
        {
          "id": "s07",
          "name": "Have/Has + S + V3 + yet?",
          "formula": "Have/Has + S + V3 + yet?",
          "usage": "Đã làm gì chưa?",
          "examples": [
            "Have you eaten yet?"
          ]
        },
        {
          "id": "s08",
          "name": "S + have/has just + V3",
          "formula": "S + have/has just + V3",
          "usage": "Vừa mới làm gì",
          "examples": [
            "I've just arrived."
          ]
        },
        {
          "id": "s09",
          "name": "S + was/were + V-ing + when + S + V2",
          "formula": "S + was/were + V-ing + when + S + V2",
          "usage": "Đang làm gì thì việc khác xảy ra",
          "examples": [
            "I was sleeping when you called."
          ]
        },
        {
          "id": "s10",
          "name": "S + used to + V",
          "formula": "S + used to + V",
          "usage": "Từng làm gì trong quá khứ",
          "examples": [
            "I used to smoke."
          ]
        }
      ]
    },
    {
      "id": "p2",
      "name": "Phần 2: Mong muốn, khả năng và lời khuyên",
      "description": "Muốn, ước, nên, phải, và các cấu trúc về khả năng.",
      "structures": [
        {
          "id": "s11",
          "name": "S + want to + V",
          "formula": "S + want to + V",
          "usage": "Muốn làm gì",
          "examples": [
            "I want to go home."
          ]
        },
        {
          "id": "s12",
          "name": "S + would like to + V",
          "formula": "S + would like to + V",
          "usage": "Muốn làm gì (lịch sự)",
          "examples": [
            "I'd like to ask something."
          ]
        },
        {
          "id": "s13",
          "name": "S + feel like + V-ing",
          "formula": "S + feel like + V-ing",
          "usage": "Cảm thấy muốn làm gì",
          "examples": [
            "I feel like sleeping."
          ]
        },
        {
          "id": "s14",
          "name": "S + would rather + V",
          "formula": "S + would rather + V",
          "usage": "Thích làm gì hơn",
          "examples": [
            "I'd rather stay home."
          ]
        },
        {
          "id": "s15",
          "name": "S + wish + S + V2",
          "formula": "S + wish + S + V2 (were/had...)",
          "usage": "Ước điều trái với hiện tại",
          "examples": [
            "I wish I had more time."
          ]
        },
        {
          "id": "s16",
          "name": "S + wish + S + could + V",
          "formula": "S + wish + S + could + V",
          "usage": "Ước có thể làm gì",
          "examples": [
            "I wish I could fly."
          ]
        },
        {
          "id": "s17",
          "name": "S + should + V",
          "formula": "S + should + V",
          "usage": "Nên làm gì",
          "examples": [
            "You should rest."
          ]
        },
        {
          "id": "s18",
          "name": "S + had better + V",
          "formula": "S + had better + V",
          "usage": "Tốt hơn nên làm gì",
          "examples": [
            "You'd better leave now."
          ]
        },
        {
          "id": "s19",
          "name": "S + have to + V",
          "formula": "S + have to + V",
          "usage": "Phải làm gì",
          "examples": [
            "I have to work."
          ]
        },
        {
          "id": "s20",
          "name": "S + be able to + V",
          "formula": "S + am/is/are/will be + able to + V",
          "usage": "Có khả năng làm gì",
          "examples": [
            "I'll be able to help."
          ]
        }
      ]
    },
    {
      "id": "p3",
      "name": "Phần 3: Thói quen và hành động",
      "description": "Quen với việc gì, cứ làm gì, bận làm gì, sắp làm gì.",
      "structures": [
        {
          "id": "s21",
          "name": "S + be used to + V-ing/N",
          "formula": "S + am/is/are + used to + V-ing/N",
          "usage": "Quen với việc gì",
          "examples": [
            "I'm used to waking up early."
          ]
        },
        {
          "id": "s22",
          "name": "S + get used to + V-ing/N",
          "formula": "S + get used to + V-ing/N",
          "usage": "Dần quen với việc gì",
          "examples": [
            "I'm getting used to my new job."
          ]
        },
        {
          "id": "s23",
          "name": "S + keep + V-ing",
          "formula": "S + keep + V-ing",
          "usage": "Cứ tiếp tục làm gì",
          "examples": [
            "Keep going."
          ]
        },
        {
          "id": "s24",
          "name": "S + stop + V-ing",
          "formula": "S + stop + V-ing",
          "usage": "Dừng làm việc gì",
          "examples": [
            "Stop talking."
          ]
        },
        {
          "id": "s25",
          "name": "S + end up + V-ing",
          "formula": "S + end up + V-ing",
          "usage": "Cuối cùng lại làm gì",
          "examples": [
            "I ended up staying home."
          ]
        },
        {
          "id": "s26",
          "name": "S + be busy + V-ing",
          "formula": "S + am/is/are + busy + V-ing",
          "usage": "Bận làm gì",
          "examples": [
            "I'm busy studying."
          ]
        },
        {
          "id": "s27",
          "name": "S + spend + time/money + V-ing",
          "formula": "S + spend + time/money + V-ing",
          "usage": "Dành thời gian/tiền làm gì",
          "examples": [
            "I spend an hour reading."
          ]
        },
        {
          "id": "s28",
          "name": "It takes + someone + time + to V",
          "formula": "It takes + O + time + to V",
          "usage": "Ai mất bao lâu để làm gì",
          "examples": [
            "It takes me 20 minutes to get there."
          ]
        },
        {
          "id": "s29",
          "name": "S + be about to + V",
          "formula": "S + am/is/are + about to + V",
          "usage": "Sắp sửa làm gì",
          "examples": [
            "I'm about to leave."
          ]
        },
        {
          "id": "s30",
          "name": "S + be supposed to + V",
          "formula": "S + am/is/are + supposed to + V",
          "usage": "Được cho là phải làm gì / đáng lẽ phải làm gì",
          "examples": [
            "I'm supposed to call him."
          ]
        }
      ]
    },
    {
      "id": "p4",
      "name": "Phần 4: Ý kiến và giao tiếp tự nhiên",
      "description": "Diễn đạt ý kiến, sự không chắc chắn, mong chờ.",
      "structures": [
        {
          "id": "s31",
          "name": "I think (that) + S + V",
          "formula": "I think (that) + S + V",
          "usage": "Tôi nghĩ rằng…",
          "examples": [
            "I think you're right."
          ]
        },
        {
          "id": "s32",
          "name": "I don't think (that) + S + V",
          "formula": "I don't think (that) + S + V",
          "usage": "Tôi không nghĩ rằng…",
          "examples": [
            "I don't think it's true."
          ]
        },
        {
          "id": "s33",
          "name": "It seems like + S + V",
          "formula": "It seems like + S + V",
          "usage": "Có vẻ như…",
          "examples": [
            "It seems like he's busy."
          ]
        },
        {
          "id": "s34",
          "name": "It depends on + N",
          "formula": "It depends on + N/wh-clause",
          "usage": "Còn tùy vào…",
          "examples": [
            "It depends on the weather."
          ]
        },
        {
          "id": "s35",
          "name": "I'm not sure if/whether + S + V",
          "formula": "I'm not sure if/whether + S + V",
          "usage": "Tôi không chắc liệu…",
          "examples": [
            "I'm not sure if he's home."
          ]
        },
        {
          "id": "s36",
          "name": "The thing is (that) + S + V",
          "formula": "The thing is (that) + S + V",
          "usage": "Vấn đề là…",
          "examples": [
            "The thing is, I'm busy."
          ]
        },
        {
          "id": "s37",
          "name": "As far as I know, + S + V",
          "formula": "As far as I know, + S + V",
          "usage": "Theo như tôi biết…",
          "examples": [
            "As far as I know, he's single."
          ]
        },
        {
          "id": "s38",
          "name": "I used to think that + S + V",
          "formula": "I used to think that + S + V",
          "usage": "Trước đây tôi từng nghĩ rằng…",
          "examples": [
            "I used to think that he was shy."
          ]
        },
        {
          "id": "s39",
          "name": "I can't wait to + V",
          "formula": "I can't wait to + V",
          "usage": "Nóng lòng muốn làm gì",
          "examples": [
            "I can't wait to see you."
          ]
        },
        {
          "id": "s40",
          "name": "I look forward to + V-ing/N",
          "formula": "I look forward to + V-ing/N",
          "usage": "Mong chờ điều gì",
          "examples": [
            "I look forward to meeting you."
          ]
        }
      ]
    },
    {
      "id": "p5",
      "name": "Phần 5: Câu phức và cấu trúc mở rộng",
      "description": "Quá… để, đủ… để, càng… càng…, mặc dù, miễn là, câu điều kiện.",
      "structures": [
        {
          "id": "s41",
          "name": "Too + adj + to V",
          "formula": "S + am/is/are + too + adj + to V",
          "usage": "Quá… để có thể làm gì",
          "examples": [
            "I'm too tired to work."
          ]
        },
        {
          "id": "s42",
          "name": "Adj + enough + to V",
          "formula": "S + am/is/are + adj + enough + to V",
          "usage": "Đủ… để làm gì",
          "examples": [
            "I'm strong enough to carry it."
          ]
        },
        {
          "id": "s43",
          "name": "The more…, the more…",
          "formula": "The + comparative + S + V, the + comparative + S + V",
          "usage": "Càng… càng…",
          "examples": [
            "The more I practice, the better I get."
          ]
        },
        {
          "id": "s44",
          "name": "As soon as + S + V",
          "formula": "As soon as + S + V, S + V",
          "usage": "Ngay khi…",
          "examples": [
            "Call me as soon as you arrive."
          ]
        },
        {
          "id": "s45",
          "name": "Even though + S + V",
          "formula": "Even though + S + V, S + V",
          "usage": "Mặc dù…",
          "examples": [
            "Even though I'm tired, I'll go."
          ]
        },
        {
          "id": "s46",
          "name": "As long as + S + V",
          "formula": "S + V + as long as + S + V",
          "usage": "Miễn là…",
          "examples": [
            "You can stay as long as you're quiet."
          ]
        },
        {
          "id": "s47",
          "name": "Without + V-ing",
          "formula": "S + V + without + V-ing",
          "usage": "Mà không làm gì",
          "examples": [
            "He left without saying goodbye."
          ]
        },
        {
          "id": "s48",
          "name": "Have/Get + something + V3",
          "formula": "S + have/get + O + V3",
          "usage": "Nhờ/thuê người làm gì cho mình",
          "examples": [
            "I had my hair cut."
          ]
        },
        {
          "id": "s49",
          "name": "Should/could/would + have + V3",
          "formula": "S + should/could/would + have + V3",
          "usage": "Đáng lẽ/có thể đã… trong quá khứ",
          "examples": [
            "I should have called you."
          ]
        },
        {
          "id": "s50",
          "name": "If + S + V2, S + would + V",
          "formula": "If + S + V2 (were), S + would + V",
          "usage": "Nếu… thì… (giả định hiện tại)",
          "examples": [
            "If I had money, I'd travel."
          ]
        }
      ]
    },
    {
      "id": "p6",
      "name": "Phần 6: Tổng hợp Mục 1 + Mục 2",
      "description": "Câu ghép/câu phức kết hợp thì, thời gian với mong muốn, khả năng, lời khuyên.",
      "structures": [
        {
          "id": "s51",
          "name": "Kết hợp Thì & Mong muốn/Khả năng/Lời khuyên",
          "formula": "Mệnh đề thì/thời gian + liên từ + Mệnh đề mong muốn/khả năng/lời khuyên",
          "usage": "Luyện phản xạ nối hai mệnh đề tự nhiên trong hội thoại.",
          "examples": [
            "I've just arrived at the cafe, and now I want to go home."
          ]
        }
      ]
    },
    {
      "id": "p7",
      "name": "Phần 7: Tổng hợp Mục 3 + Mục 4",
      "description": "Câu ghép/câu phức kết hợp thói quen, hành động với ý kiến và giao tiếp tự nhiên.",
      "structures": [
        {
          "id": "s52",
          "name": "Kết hợp Thói quen/Hành động & Ý kiến/Giao tiếp",
          "formula": "Mệnh đề ý kiến/giao tiếp + Mệnh đề thói quen/hành động",
          "usage": "Diễn đạt suy nghĩ, dự đoán kết hợp thói quen và hành động hằng ngày.",
          "examples": [
            "I'm used to staying up late, but I don't think it's good for my health."
          ]
        }
      ]
    },
    {
      "id": "p8",
      "name": "Phần 8: Cụm giao tiếp & Phrasal verbs thông dụng",
      "description": "Những cụm từ cửa miệng và cụm động từ xuất hiện dày đặc trong hội thoại hằng ngày.",
      "structures": [
        {
          "id": "s53",
          "name": "Cụm giao tiếp thông dụng (Common Expressions)",
          "formula": "Stand by for / By the way / No way / Fair enough / It's up to you / At the end of the day...",
          "usage": "Dùng để phản hồi tự nhiên, chuyển ý hoặc chốt vấn đề trong giao tiếp.",
          "examples": [
            "That makes sense.",
            "At the end of the day, it's up to you."
          ]
        },
        {
          "id": "s54",
          "name": "Cụm động từ hay gặp (Phrasal Verbs)",
          "formula": "find out / figure out / come up with / put up with / get along with / run out of / turn out...",
          "usage": "Thay thế động từ đơn giúp câu nói tự nhiên như người bản xứ.",
          "examples": [
            "I'll figure it out.",
            "We're running out of time."
          ]
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "q001",
      "partId": "p1",
      "structureId": "s01",
      "vi": "Hôm nay tôi mệt quá.",
      "answers": [
        "I'm so tired today.",
        "I am really tired today."
      ],
      "keywords": [
        [
          "tired"
        ],
        [
          "today"
        ]
      ],
      "note": "S + am/is/are + adj: diễn tả trạng thái hiện tại."
    },
    {
      "id": "q002",
      "partId": "p1",
      "structureId": "s02",
      "vi": "Tôi đang đợi xe buýt.",
      "answers": [
        "I'm waiting for the bus.",
        "I am waiting for the bus."
      ],
      "keywords": [
        [
          "waiting"
        ],
        [
          "bus"
        ]
      ],
      "note": "wait for + N: đợi ai/cái gì, chia hiện tại tiếp diễn."
    },
    {
      "id": "q003",
      "partId": "p1",
      "structureId": "s03",
      "vi": "Tôi định gọi một ly cà phê sữa đá.",
      "answers": [
        "I'm going to order an iced milk coffee.",
        "I am going to order an iced coffee with milk."
      ],
      "keywords": [
        [
          "going to"
        ],
        [
          "order",
          "get"
        ]
      ],
      "note": "be going to + V: diễn tả dự định sắp làm."
    },
    {
      "id": "q004",
      "partId": "p1",
      "structureId": "s04",
      "vi": "Có lẽ tối nay tôi sẽ nấu cơm ở nhà.",
      "answers": [
        "I'll probably cook dinner at home tonight.",
        "I will probably cook at home tonight."
      ],
      "keywords": [
        [
          "probably"
        ],
        [
          "cook"
        ]
      ],
      "note": "will probably + V: dự đoán có khả năng xảy ra."
    },
    {
      "id": "q005",
      "partId": "p1",
      "structureId": "s05",
      "vi": "Tôi ăn sáng xong rồi.",
      "answers": [
        "I've finished breakfast.",
        "I have already had breakfast.",
        "I've eaten breakfast."
      ],
      "keywords": [
        [
          "have",
          "'ve"
        ],
        [
          "finished",
          "eaten",
          "had"
        ]
      ],
      "note": "Hiện tại hoàn thành diễn tả hành động vừa hoàn tất."
    },
    {
      "id": "q006",
      "partId": "p1",
      "structureId": "s06",
      "vi": "Tôi sống ở khu này được ba năm rồi.",
      "answers": [
        "I've lived in this area for three years.",
        "I have lived in this neighborhood for 3 years."
      ],
      "keywords": [
        [
          "have",
          "'ve"
        ],
        [
          "for"
        ]
      ],
      "note": "for + khoảng thời gian (for three years)."
    },
    {
      "id": "q007",
      "partId": "p1",
      "structureId": "s07",
      "vi": "Bạn trả tiền chưa?",
      "answers": [
        "Have you paid yet?",
        "Have you paid the bill yet?"
      ],
      "keywords": [
        [
          "have"
        ],
        [
          "paid"
        ],
        [
          "yet"
        ]
      ],
      "note": "Have/Has + S + V3 + yet? dùng trong câu hỏi đã làm gì chưa."
    },
    {
      "id": "q008",
      "partId": "p1",
      "structureId": "s08",
      "vi": "Tôi vừa mới đến quán.",
      "answers": [
        "I've just arrived at the cafe.",
        "I have just arrived at the shop."
      ],
      "keywords": [
        [
          "just"
        ],
        [
          "arrived",
          "got"
        ]
      ],
      "note": "have/has + just + V3: vừa mới xảy ra."
    },
    {
      "id": "q009",
      "partId": "p1",
      "structureId": "s09",
      "vi": "Tôi đang tắm thì điện thoại reo.",
      "answers": [
        "I was taking a shower when the phone rang.",
        "I was showering when my phone rang."
      ],
      "keywords": [
        [
          "was"
        ],
        [
          "when"
        ],
        [
          "rang"
        ]
      ],
      "note": "Hành động đang diễn ra (was taking a shower) thì hành động khác xen vào (rang)."
    },
    {
      "id": "q010",
      "partId": "p1",
      "structureId": "s10",
      "vi": "Hồi nhỏ tôi hay đi bơi ở sông.",
      "answers": [
        "I used to swim in the river when I was a kid.",
        "When I was young, I used to go swimming in the river."
      ],
      "keywords": [
        [
          "used to"
        ],
        [
          "swim",
          "swimming"
        ]
      ],
      "note": "used to + V: thói quen trong quá khứ nay không còn."
    },
    {
      "id": "q011",
      "partId": "p1",
      "structureId": "s02",
      "vi": "Tôi đang kiểm tra lỗi trên hệ thống, đợi tôi chút nhé.",
      "answers": [
        "I'm checking the bug on the system, wait for me a second.",
        "I am checking the system error, give me a moment."
      ],
      "keywords": [
        [
          "checking"
        ],
        [
          "bug",
          "error",
          "system"
        ]
      ],
      "note": "Hiện tại tiếp diễn cho hành động đang diễn ra ngay lúc nói."
    },
    {
      "id": "q012",
      "partId": "p1",
      "structureId": "s06",
      "vi": "Tôi quen anh ấy từ hồi học đại học đến giờ.",
      "answers": [
        "I've known him since college.",
        "I have known him since we were in university."
      ],
      "keywords": [
        [
          "known"
        ],
        [
          "since"
        ]
      ],
      "note": "since + mốc thời gian (since college). Lưu ý know không chia tiếp diễn."
    },
    {
      "id": "q013",
      "partId": "p1",
      "structureId": "s04",
      "vi": "Cuối tuần chắc tôi chỉ nằm nhà thôi.",
      "answers": [
        "I'll probably just stay home this weekend.",
        "I will probably just stay in this weekend."
      ],
      "keywords": [
        [
          "probably"
        ],
        [
          "stay"
        ]
      ],
      "note": "will probably + V diễn tả dự định chưa chắc chắn 100%."
    },
    {
      "id": "q014",
      "partId": "p1",
      "structureId": "s08",
      "vi": "Anh Nam vừa ra khỏi phòng họp đó.",
      "answers": [
        "Nam has just left the meeting room.",
        "Nam just stepped out of the meeting room."
      ],
      "keywords": [
        [
          "just"
        ],
        [
          "left",
          "stepped"
        ]
      ],
      "note": "has just + V3: vừa mới rời khỏi."
    },
    {
      "id": "q015",
      "partId": "p1",
      "structureId": "s10",
      "vi": "Quán này hồi trước ngon lắm, giờ thì khác rồi.",
      "answers": [
        "This place used to be really good, but it's different now.",
        "This restaurant used to be delicious, now it has changed."
      ],
      "keywords": [
        [
          "used to"
        ],
        [
          "good",
          "delicious",
          "great"
        ]
      ],
      "note": "used to be + adj: trước đây từng như vậy."
    },
    {
      "id": "q016",
      "partId": "p1",
      "structureId": "s07",
      "vi": "Cái lỗi hôm qua sửa xong chưa?",
      "answers": [
        "Has yesterday's bug been fixed yet?",
        "Have you fixed yesterday's bug yet?"
      ],
      "keywords": [
        [
          "fixed"
        ],
        [
          "yet"
        ]
      ],
      "note": "Dùng hiện tại hoàn thành với yet để hỏi tiến độ."
    },
    {
      "id": "q017",
      "partId": "p1",
      "structureId": "s09",
      "vi": "Tôi đang đi trên đường thì trời đổ mưa.",
      "answers": [
        "I was walking down the street when it started raining.",
        "I was on my way when it rained."
      ],
      "keywords": [
        [
          "was"
        ],
        [
          "when"
        ],
        [
          "rained",
          "raining"
        ]
      ],
      "note": "Quá khứ tiếp diễn + when + quá khứ đơn."
    },
    {
      "id": "q018",
      "partId": "p1",
      "structureId": "s06",
      "vi": "Từ sáng đến giờ tôi chưa ăn gì cả.",
      "answers": [
        "I haven't eaten anything since this morning.",
        "I have not had anything to eat since morning."
      ],
      "keywords": [
        [
          "haven't",
          "have not"
        ],
        [
          "since"
        ]
      ],
      "note": "Phủ định hiện tại hoàn thành + since + mốc thời gian."
    },
    {
      "id": "q019",
      "partId": "p1",
      "structureId": "s03",
      "vi": "Tuần sau tôi định xin nghỉ phép, không biết sếp có đồng ý không.",
      "answers": [
        "I'm going to ask for leave next week, I don't know if my boss will approve.",
        "I am going to take a day off next week, not sure if the boss will agree."
      ],
      "keywords": [
        [
          "going to"
        ],
        [
          "leave",
          "day off"
        ]
      ],
      "note": "be going to + V diễn tả kế hoạch đã có dự tính."
    },
    {
      "id": "q020",
      "partId": "p1",
      "structureId": "s05",
      "vi": "Tôi chưa bao giờ thấy kẹt xe kinh khủng như hôm nay.",
      "answers": [
        "I've never seen traffic as terrible as today.",
        "I have never seen such a bad traffic jam as today."
      ],
      "keywords": [
        [
          "never"
        ],
        [
          "seen"
        ]
      ],
      "note": "S + have/has + never + V3: trải nghiệm chưa từng có tính đến hiện tại."
    },
    {
      "id": "q021",
      "partId": "p2",
      "structureId": "s11",
      "vi": "Tôi muốn về nhà.",
      "answers": [
        "I want to go home."
      ],
      "keywords": [
        [
          "want to"
        ],
        [
          "home"
        ]
      ],
      "note": "want to + V: muốn làm gì."
    },
    {
      "id": "q022",
      "partId": "p2",
      "structureId": "s12",
      "vi": "Tôi muốn đặt một bàn cho hai người.",
      "answers": [
        "I'd like to book a table for two.",
        "I would like to reserve a table for two."
      ],
      "keywords": [
        [
          "like to"
        ],
        [
          "table"
        ]
      ],
      "note": "would like to + V: diễn đạt mong muốn lịch sự."
    },
    {
      "id": "q023",
      "partId": "p2",
      "structureId": "s13",
      "vi": "Tự nhiên tôi thấy muốn đi dạo.",
      "answers": [
        "I suddenly feel like going for a walk.",
        "I feel like taking a walk."
      ],
      "keywords": [
        [
          "feel like"
        ],
        [
          "walk",
          "walking"
        ]
      ],
      "note": "feel like + V-ing: cảm thấy có hứng làm gì."
    },
    {
      "id": "q024",
      "partId": "p2",
      "structureId": "s14",
      "vi": "Tôi thích ở nhà hơn là đi chơi.",
      "answers": [
        "I'd rather stay home than go out.",
        "I would rather stay at home than hang out."
      ],
      "keywords": [
        [
          "rather"
        ],
        [
          "stay"
        ]
      ],
      "note": "would rather + V (than + V): thích làm gì hơn."
    },
    {
      "id": "q025",
      "partId": "p2",
      "structureId": "s15",
      "vi": "Ước gì tôi có nhiều thời gian hơn.",
      "answers": [
        "I wish I had more time."
      ],
      "keywords": [
        [
          "wish"
        ],
        [
          "had"
        ]
      ],
      "note": "wish + S + V2 (quá khứ đơn) cho điều ước ở hiện tại."
    },
    {
      "id": "q026",
      "partId": "p2",
      "structureId": "s16",
      "vi": "Ước gì tôi có thể nói tiếng Anh trôi chảy.",
      "answers": [
        "I wish I could speak English fluently."
      ],
      "keywords": [
        [
          "wish"
        ],
        [
          "could"
        ],
        [
          "speak"
        ]
      ],
      "note": "wish + S + could + V: ước có khả năng làm gì."
    },
    {
      "id": "q027",
      "partId": "p2",
      "structureId": "s17",
      "vi": "Bạn nên nghỉ ngơi đi.",
      "answers": [
        "You should get some rest.",
        "You should rest."
      ],
      "keywords": [
        [
          "should"
        ],
        [
          "rest"
        ]
      ],
      "note": "should + V: đưa ra lời khuyên."
    },
    {
      "id": "q028",
      "partId": "p2",
      "structureId": "s18",
      "vi": "Bạn đi ngay đi, kẻo trễ giờ đó.",
      "answers": [
        "You'd better leave now, or you'll be late.",
        "You had better go now before you're late."
      ],
      "keywords": [
        [
          "better"
        ],
        [
          "leave",
          "go"
        ]
      ],
      "note": "had better + V: khuyên mạnh mẽ, mang hàm ý cảnh báo nếu không làm."
    },
    {
      "id": "q029",
      "partId": "p2",
      "structureId": "s19",
      "vi": "Sáng mai tôi phải đi làm sớm.",
      "answers": [
        "I have to go to work early tomorrow morning.",
        "I have to start work early tomorrow."
      ],
      "keywords": [
        [
          "have to"
        ],
        [
          "early"
        ]
      ],
      "note": "have to + V: diễn tả sự bắt buộc."
    },
    {
      "id": "q030",
      "partId": "p2",
      "structureId": "s12",
      "vi": "Anh cho em xin năm phút để trao đổi về tiến độ nhé.",
      "answers": [
        "I'd like to take five minutes to discuss the progress.",
        "Could I have five minutes to talk about the progress?"
      ],
      "keywords": [
        [
          "like",
          "could"
        ],
        [
          "minutes"
        ],
        [
          "progress"
        ]
      ],
      "note": "Dùng would like to hoặc Could I... để đề nghị lịch sự nơi công sở."
    },
    {
      "id": "q031",
      "partId": "p2",
      "structureId": "s19",
      "vi": "Tối nay tôi phải ở lại làm thêm vì hệ thống bị lỗi.",
      "answers": [
        "I have to stay late tonight because the system is down.",
        "I have to work overtime tonight due to a system error."
      ],
      "keywords": [
        [
          "have to"
        ],
        [
          "overtime",
          "late"
        ]
      ],
      "note": "have to + V diễn tả nghĩa vụ phát sinh do hoàn cảnh."
    },
    {
      "id": "q032",
      "partId": "p2",
      "structureId": "s17",
      "vi": "Bạn khởi động lại máy trước rồi hẵng báo bên IT.",
      "answers": [
        "You should restart your computer first before reporting to IT.",
        "You should reboot your machine before notifying IT."
      ],
      "keywords": [
        [
          "should"
        ],
        [
          "restart",
          "reboot"
        ]
      ],
      "note": "should + V đưa ra gợi ý trình tự xử lý."
    },
    {
      "id": "q033",
      "partId": "p2",
      "structureId": "s13",
      "vi": "Trời nóng thế này, tôi chỉ muốn nằm điều hòa cả ngày.",
      "answers": [
        "It's so hot, I just feel like staying in the AC all day.",
        "With this heat, I just feel like lying in an air-conditioned room all day."
      ],
      "keywords": [
        [
          "feel like"
        ],
        [
          "all day"
        ]
      ],
      "note": "feel like + V-ing diễn tả cảm giác thèm làm gì."
    },
    {
      "id": "q034",
      "partId": "p2",
      "structureId": "s14",
      "vi": "Chắc tôi ở nhà thôi, giờ này ra đường kẹt xe lắm.",
      "answers": [
        "I'd rather just stay home, traffic is terrible right now.",
        "I'd rather stay in, the roads are super congested at this hour."
      ],
      "keywords": [
        [
          "rather"
        ],
        [
          "stay"
        ]
      ],
      "note": "would rather + V: chọn phương án ưu tiên hơn."
    },
    {
      "id": "q035",
      "partId": "p2",
      "structureId": "s15",
      "vi": "Giá mà hôm nay không phải đi làm.",
      "answers": [
        "I wish I didn't have to go to work today.",
        "I wish I didn't have to work today."
      ],
      "keywords": [
        [
          "wish"
        ],
        [
          "didn't"
        ]
      ],
      "note": "wish + S + didn't + V: ước điều trái với hiện tại."
    },
    {
      "id": "q036",
      "partId": "p2",
      "structureId": "s16",
      "vi": "Giá mà tôi biết đường đi tắt.",
      "answers": [
        "I wish I knew a shortcut.",
        "I wish I could find a shortcut."
      ],
      "keywords": [
        [
          "wish"
        ],
        [
          "knew",
          "could"
        ]
      ],
      "note": "wish + S + V2 (knew)."
    },
    {
      "id": "q037",
      "partId": "p2",
      "structureId": "s18",
      "vi": "Bạn mang theo áo mưa đi, không là lát ướt hết đó.",
      "answers": [
        "You'd better bring a raincoat, or you'll get soaked later.",
        "You had better take a raincoat, otherwise you'll get wet."
      ],
      "keywords": [
        [
          "better"
        ],
        [
          "raincoat"
        ]
      ],
      "note": "had better + V cảnh báo hậu quả nếu không làm."
    },
    {
      "id": "q038",
      "partId": "p2",
      "structureId": "s20",
      "vi": "Chiều nay tôi rảnh nên dọn nhà giúp bạn được.",
      "answers": [
        "I'm free this afternoon so I'll be able to help you clean the house.",
        "I'm free this afternoon, so I can help you clean up."
      ],
      "keywords": [
        [
          "able to",
          "can"
        ],
        [
          "help"
        ]
      ],
      "note": "be able to + V / can + V diễn tả khả năng thực hiện."
    },
    {
      "id": "q039",
      "partId": "p2",
      "structureId": "s20",
      "vi": "Chiều mai tôi rảnh, vụ đó để tôi hỗ trợ xử lý.",
      "answers": [
        "I'm free tomorrow afternoon, I'll be able to help handle that.",
        "I'm available tomorrow afternoon, so I can help sort that out."
      ],
      "keywords": [
        [
          "able to",
          "can"
        ],
        [
          "handle",
          "sort"
        ]
      ],
      "note": "will be able to + V nói về khả năng trong tương lai."
    },
    {
      "id": "q040",
      "partId": "p2",
      "structureId": "s18",
      "vi": "Báo khách luôn đi, không là họ phàn nàn đó.",
      "answers": [
        "You'd better inform the client right away, or they'll complain.",
        "We'd better notify the customer now before they complain."
      ],
      "keywords": [
        [
          "better"
        ],
        [
          "complain"
        ]
      ],
      "note": "had better + V dùng khi cần hành động gấp để tránh rắc rối."
    },
    {
      "id": "q041",
      "partId": "p3",
      "structureId": "s21",
      "vi": "Tôi quen dậy sớm rồi.",
      "answers": [
        "I'm used to waking up early.",
        "I am used to getting up early."
      ],
      "keywords": [
        [
          "used to"
        ],
        [
          "waking",
          "getting"
        ]
      ],
      "note": "be used to + V-ing: đã quen với việc gì."
    },
    {
      "id": "q042",
      "partId": "p3",
      "structureId": "s22",
      "vi": "Tôi đang dần quen với công việc mới.",
      "answers": [
        "I'm getting used to my new job.",
        "I am getting used to the new job."
      ],
      "keywords": [
        [
          "getting used to"
        ],
        [
          "new job"
        ]
      ],
      "note": "get used to + N/V-ing: đang trong quá trình làm quen."
    },
    {
      "id": "q043",
      "partId": "p3",
      "structureId": "s23",
      "vi": "Cứ đi thẳng, đừng quay lại.",
      "answers": [
        "Keep going straight, don't look back.",
        "Keep going straight and don't turn back."
      ],
      "keywords": [
        [
          "keep"
        ],
        [
          "going"
        ]
      ],
      "note": "keep + V-ing: tiếp tục làm gì."
    },
    {
      "id": "q044",
      "partId": "p3",
      "structureId": "s24",
      "vi": "Đừng nói nữa.",
      "answers": [
        "Stop talking."
      ],
      "keywords": [
        [
          "stop"
        ],
        [
          "talking"
        ]
      ],
      "note": "stop + V-ing: dừng hẳn việc đang làm."
    },
    {
      "id": "q045",
      "partId": "p3",
      "structureId": "s25",
      "vi": "Cuối cùng tôi ở nhà luôn.",
      "answers": [
        "I ended up staying home.",
        "I ended up staying at home."
      ],
      "keywords": [
        [
          "ended up"
        ],
        [
          "staying"
        ]
      ],
      "note": "end up + V-ing: kết cục lại làm điều gì đó ngoài dự tính."
    },
    {
      "id": "q046",
      "partId": "p3",
      "structureId": "s26",
      "vi": "Tôi đang bận học bài.",
      "answers": [
        "I'm busy studying.",
        "I am busy studying."
      ],
      "keywords": [
        [
          "busy"
        ],
        [
          "studying"
        ]
      ],
      "note": "be busy + V-ing: bận rộn làm gì."
    },
    {
      "id": "q047",
      "partId": "p3",
      "structureId": "s27",
      "vi": "Tối nào tôi cũng dành một tiếng đọc sách.",
      "answers": [
        "I spend an hour reading every night.",
        "Every evening, I spend an hour reading books."
      ],
      "keywords": [
        [
          "spend"
        ],
        [
          "reading"
        ]
      ],
      "note": "spend + thời gian + V-ing."
    },
    {
      "id": "q048",
      "partId": "p3",
      "structureId": "s28",
      "vi": "Tôi mất 20 phút để đến đó.",
      "answers": [
        "It takes me 20 minutes to get there.",
        "It takes me twenty minutes to get there."
      ],
      "keywords": [
        [
          "takes"
        ],
        [
          "minutes"
        ],
        [
          "to"
        ]
      ],
      "note": "It takes + O + time + to V."
    },
    {
      "id": "q049",
      "partId": "p3",
      "structureId": "s29",
      "vi": "Tôi sắp đi rồi.",
      "answers": [
        "I'm about to leave.",
        "I am about to go."
      ],
      "keywords": [
        [
          "about to"
        ],
        [
          "leave",
          "go"
        ]
      ],
      "note": "be about to + V: sắp sửa làm gì ngay lập tức."
    },
    {
      "id": "q050",
      "partId": "p3",
      "structureId": "s30",
      "vi": "Theo kế hoạch thì tôi phải gọi cho anh ấy.",
      "answers": [
        "I'm supposed to call him.",
        "I am supposed to give him a call."
      ],
      "keywords": [
        [
          "supposed to"
        ],
        [
          "call"
        ]
      ],
      "note": "be supposed to + V: có bổn phận/kế hoạch phải làm gì."
    },
    {
      "id": "q051",
      "partId": "p3",
      "structureId": "s21",
      "vi": "Ăn cay hoài nên giờ tôi quen rồi, không thấy cay nữa.",
      "answers": [
        "I eat spicy food all the time so I'm used to it now, it doesn't feel spicy anymore.",
        "I'm used to eating spicy food now, so I don't find it spicy anymore."
      ],
      "keywords": [
        [
          "used to"
        ],
        [
          "spicy"
        ]
      ],
      "note": "be used to + N/V-ing: đã quen với cảm giác/thói quen."
    },
    {
      "id": "q052",
      "partId": "p3",
      "structureId": "s22",
      "vi": "Mới lên thành phố nên tôi chưa quen được nhịp sống vội vã.",
      "answers": [
        "I just moved to the city so I haven't gotten used to the fast pace of life yet.",
        "Since I just moved to the city, I'm still getting used to the hectic lifestyle."
      ],
      "keywords": [
        [
          "used to"
        ],
        [
          "pace",
          "lifestyle"
        ]
      ],
      "note": "get used to + N: làm quen với môi trường mới."
    },
    {
      "id": "q053",
      "partId": "p3",
      "structureId": "s28",
      "vi": "Đi bộ từ đây ra bến xe mất khoảng mười phút.",
      "answers": [
        "It takes about ten minutes to walk from here to the bus stop.",
        "It takes around 10 minutes to walk to the station from here."
      ],
      "keywords": [
        [
          "takes"
        ],
        [
          "minutes"
        ],
        [
          "walk"
        ]
      ],
      "note": "It takes + time + to V."
    },
    {
      "id": "q054",
      "partId": "p3",
      "structureId": "s23",
      "vi": "Cô ấy cứ gọi điện hoài làm tôi phát bực.",
      "answers": [
        "She keeps calling me, which drives me crazy.",
        "She keeps calling over and over and it annoys me."
      ],
      "keywords": [
        [
          "keeps"
        ],
        [
          "calling"
        ]
      ],
      "note": "keep + V-ing diễn tả hành động lặp đi lặp lại gây khó chịu."
    },
    {
      "id": "q055",
      "partId": "p3",
      "structureId": "s25",
      "vi": "Định đi ăn tối thôi mà rốt cuộc ngồi cà phê tới khuya.",
      "answers": [
        "We only planned to get dinner, but we ended up hanging out at a cafe until late.",
        "I just meant to grab dinner, yet I ended up staying at a coffee shop till late."
      ],
      "keywords": [
        [
          "ended up"
        ],
        [
          "cafe",
          "coffee"
        ]
      ],
      "note": "end up + V-ing: kết quả cuối cùng khác với dự định ban đầu."
    },
    {
      "id": "q056",
      "partId": "p3",
      "structureId": "s24",
      "vi": "Anh ấy bỏ hút thuốc hồi năm ngoái rồi.",
      "answers": [
        "He stopped smoking last year.",
        "He quit smoking last year."
      ],
      "keywords": [
        [
          "stopped",
          "quit"
        ],
        [
          "smoking"
        ]
      ],
      "note": "stop + V-ing: từ bỏ thói quen."
    },
    {
      "id": "q057",
      "partId": "p3",
      "structureId": "s27",
      "vi": "Tôi mất cả buổi sáng mới sửa xong cái lỗi đăng nhập.",
      "answers": [
        "I spent the whole morning fixing the login bug.",
        "It took me all morning to fix the login issue."
      ],
      "keywords": [
        [
          "spent",
          "took"
        ],
        [
          "morning"
        ],
        [
          "fix",
          "fixing"
        ]
      ],
      "note": "Dùng spend + time + V-ing hoặc It took + O + time + to V."
    },
    {
      "id": "q058",
      "partId": "p3",
      "structureId": "s29",
      "vi": "Xe buýt sắp chạy rồi, nhanh lên!",
      "answers": [
        "The bus is about to leave, hurry up!",
        "The bus is about to depart, quick!"
      ],
      "keywords": [
        [
          "about to"
        ],
        [
          "leave",
          "depart"
        ]
      ],
      "note": "be about to + V: hành động sắp xảy ra trong tích tắc."
    },
    {
      "id": "q059",
      "partId": "p3",
      "structureId": "s30",
      "vi": "Báo cáo này lẽ ra hôm nay phải nộp rồi.",
      "answers": [
        "This report is supposed to be submitted today.",
        "I was supposed to submit this report today."
      ],
      "keywords": [
        [
          "supposed to"
        ],
        [
          "report"
        ]
      ],
      "note": "be supposed to + V diễn tả kỳ vọng/hạn chót."
    },
    {
      "id": "q060",
      "partId": "p3",
      "structureId": "s26",
      "vi": "Tuần này tôi họp suốt, chẳng có thời gian trả lời email.",
      "answers": [
        "I've been busy attending meetings all week, I have no time to reply to emails.",
        "I'm busy with meetings all week and don't have time to answer emails."
      ],
      "keywords": [
        [
          "busy"
        ],
        [
          "meetings"
        ]
      ],
      "note": "be busy + V-ing / with N."
    },
    {
      "id": "q061",
      "partId": "p4",
      "structureId": "s31",
      "vi": "Tôi nghĩ bạn đúng.",
      "answers": [
        "I think you're right.",
        "I think you are right."
      ],
      "keywords": [
        [
          "think"
        ],
        [
          "right"
        ]
      ],
      "note": "I think (that) + S + V."
    },
    {
      "id": "q062",
      "partId": "p4",
      "structureId": "s32",
      "vi": "Tôi không nghĩ điều đó đúng.",
      "answers": [
        "I don't think that's true.",
        "I don't think it is true."
      ],
      "keywords": [
        [
          "don't think"
        ],
        [
          "true",
          "right"
        ]
      ],
      "note": "Chuyển phủ định về động từ think: I don't think..."
    },
    {
      "id": "q063",
      "partId": "p4",
      "structureId": "s33",
      "vi": "Có vẻ anh ấy bận.",
      "answers": [
        "It seems like he's busy.",
        "It seems like he is busy."
      ],
      "keywords": [
        [
          "seems like"
        ],
        [
          "busy"
        ]
      ],
      "note": "It seems like + S + V: phỏng đoán dựa trên dấu hiệu."
    },
    {
      "id": "q064",
      "partId": "p4",
      "structureId": "s34",
      "vi": "Còn tùy thời tiết.",
      "answers": [
        "It depends on the weather."
      ],
      "keywords": [
        [
          "depends on"
        ],
        [
          "weather"
        ]
      ],
      "note": "It depends on + N."
    },
    {
      "id": "q065",
      "partId": "p4",
      "structureId": "s35",
      "vi": "Tôi không chắc anh ấy có ở nhà không.",
      "answers": [
        "I'm not sure if he's home.",
        "I'm not sure whether he is at home."
      ],
      "keywords": [
        [
          "not sure"
        ],
        [
          "if",
          "whether"
        ]
      ],
      "note": "I'm not sure if/whether + S + V."
    },
    {
      "id": "q066",
      "partId": "p4",
      "structureId": "s36",
      "vi": "Vấn đề là tôi bận.",
      "answers": [
        "The thing is, I'm busy.",
        "The thing is that I'm busy."
      ],
      "keywords": [
        [
          "thing is"
        ],
        [
          "busy"
        ]
      ],
      "note": "The thing is (that) + S + V: nêu lý do/vấn đề cốt lõi."
    },
    {
      "id": "q067",
      "partId": "p4",
      "structureId": "s37",
      "vi": "Theo tôi biết thì anh ấy độc thân.",
      "answers": [
        "As far as I know, he's single.",
        "As far as I know, he is single."
      ],
      "keywords": [
        [
          "far as I know"
        ],
        [
          "single"
        ]
      ],
      "note": "As far as I know: giới hạn thông tin theo hiểu biết của người nói."
    },
    {
      "id": "q068",
      "partId": "p4",
      "structureId": "s38",
      "vi": "Trước đây tôi từng nghĩ vậy.",
      "answers": [
        "I used to think that.",
        "I used to think so."
      ],
      "keywords": [
        [
          "used to think"
        ]
      ],
      "note": "I used to think...: suy nghĩ cũ trong quá khứ."
    },
    {
      "id": "q069",
      "partId": "p4",
      "structureId": "s39",
      "vi": "Tôi nóng lòng muốn gặp bạn.",
      "answers": [
        "I can't wait to see you.",
        "I can't wait to meet you."
      ],
      "keywords": [
        [
          "can't wait to"
        ],
        [
          "see",
          "meet"
        ]
      ],
      "note": "can't wait to + V: diễn tả sự háo hức."
    },
    {
      "id": "q070",
      "partId": "p4",
      "structureId": "s40",
      "vi": "Tôi mong được gặp bạn.",
      "answers": [
        "I look forward to meeting you.",
        "I look forward to seeing you."
      ],
      "keywords": [
        [
          "look forward to"
        ],
        [
          "meeting",
          "seeing"
        ]
      ],
      "note": "look forward to + V-ing (to ở đây là giới từ)."
    },
    {
      "id": "q071",
      "partId": "p4",
      "structureId": "s34",
      "vi": "Bạn đi chợ hay đặt qua app? — Tùy hôm đó tôi rảnh không.",
      "answers": [
        "Do you go to the market or order via an app? — It depends on whether I'm free that day.",
        "It depends on if I have free time that day."
      ],
      "keywords": [
        [
          "depends on"
        ],
        [
          "free",
          "time"
        ]
      ],
      "note": "It depends on + mệnh đề whether/if."
    },
    {
      "id": "q072",
      "partId": "p4",
      "structureId": "s33",
      "vi": "Hình như quán này đóng cửa rồi, đèn tắt hết.",
      "answers": [
        "It seems like this place is closed, all the lights are off.",
        "It seems like the shop has closed, the lights are out."
      ],
      "keywords": [
        [
          "seems like"
        ],
        [
          "closed"
        ]
      ],
      "note": "It seems like + S + V."
    },
    {
      "id": "q073",
      "partId": "p4",
      "structureId": "s31",
      "vi": "Mình nên bàn lại với cả nhà trước khi chốt chuyến đi.",
      "answers": [
        "I think we should discuss it with the whole family before finalizing the trip.",
        "I think we should talk to the family before confirming the trip."
      ],
      "keywords": [
        [
          "think"
        ],
        [
          "should"
        ],
        [
          "trip"
        ]
      ],
      "note": "I think + S + should + V: đưa ra đề xuất nhẹ nhàng."
    },
    {
      "id": "q074",
      "partId": "p4",
      "structureId": "s39",
      "vi": "Cuối tuần sau đi biển rồi, háo hức quá!",
      "answers": [
        "We're going to the beach next weekend, I can't wait!",
        "I can't wait to go to the beach next weekend!"
      ],
      "keywords": [
        [
          "can't wait"
        ],
        [
          "beach"
        ]
      ],
      "note": "I can't wait (to V) diễn tả sự phấn khích."
    },
    {
      "id": "q075",
      "partId": "p4",
      "structureId": "s35",
      "vi": "Tôi không rõ cửa hàng mở lúc mấy giờ.",
      "answers": [
        "I'm not sure what time the store opens.",
        "I'm not sure when the shop opens."
      ],
      "keywords": [
        [
          "not sure"
        ],
        [
          "opens"
        ]
      ],
      "note": "I'm not sure + từ để hỏi (what time/when)."
    },
    {
      "id": "q076",
      "partId": "p4",
      "structureId": "s36",
      "vi": "Nói thật là tôi muốn đi, nhưng khổ nỗi không có xe.",
      "answers": [
        "Honestly, I want to go, but the thing is I don't have a ride.",
        "To be honest, I want to go, the thing is I don't have a bike."
      ],
      "keywords": [
        [
          "thing is"
        ],
        [
          "want to"
        ]
      ],
      "note": "The thing is + S + V: trình bày trở ngại thực tế."
    },
    {
      "id": "q077",
      "partId": "p4",
      "structureId": "s32",
      "vi": "Tôi nghĩ không phải do mạng đâu.",
      "answers": [
        "I don't think it's because of the internet.",
        "I don't think it's a network issue."
      ],
      "keywords": [
        [
          "don't think"
        ],
        [
          "internet",
          "network"
        ]
      ],
      "note": "I don't think + S + V."
    },
    {
      "id": "q078",
      "partId": "p4",
      "structureId": "s38",
      "vi": "Hồi mới đi làm, tôi cứ tưởng họp chỉ là ngồi nghe.",
      "answers": [
        "When I first started working, I used to think meetings were just for sitting and listening.",
        "I used to think that meetings were only about listening when I started my job."
      ],
      "keywords": [
        [
          "used to think"
        ],
        [
          "meetings"
        ]
      ],
      "note": "I used to think + S + V."
    },
    {
      "id": "q079",
      "partId": "p4",
      "structureId": "s37",
      "vi": "Theo như anh biết thì bên khách đã duyệt bản thiết kế rồi.",
      "answers": [
        "As far as I know, the client has already approved the design.",
        "As far as I know, the customer approved the design."
      ],
      "keywords": [
        [
          "far as I know"
        ],
        [
          "approved",
          "design"
        ]
      ],
      "note": "As far as I know, + S + V."
    },
    {
      "id": "q080",
      "partId": "p4",
      "structureId": "s40",
      "vi": "Mong sớm nhận được phản hồi của anh.",
      "answers": [
        "I look forward to hearing from you soon.",
        "I look forward to receiving your response soon."
      ],
      "keywords": [
        [
          "look forward to"
        ],
        [
          "hearing",
          "receiving"
        ]
      ],
      "note": "Mẫu câu kết email chuyên nghiệp: look forward to + V-ing."
    },
    {
      "id": "q081",
      "partId": "p5",
      "structureId": "s41",
      "vi": "Tôi mệt quá, không làm việc nổi.",
      "answers": [
        "I'm too tired to work.",
        "I am too tired to work."
      ],
      "keywords": [
        [
          "too"
        ],
        [
          "tired"
        ],
        [
          "to"
        ]
      ],
      "note": "too + adj + to V: quá… đến nỗi không thể…"
    },
    {
      "id": "q082",
      "partId": "p5",
      "structureId": "s42",
      "vi": "Tôi đủ khỏe để mang nó.",
      "answers": [
        "I'm strong enough to carry it.",
        "I am strong enough to carry it."
      ],
      "keywords": [
        [
          "strong"
        ],
        [
          "enough"
        ],
        [
          "to"
        ]
      ],
      "note": "adj + enough + to V (enough đứng sau tính từ)."
    },
    {
      "id": "q083",
      "partId": "p5",
      "structureId": "s43",
      "vi": "Càng luyện tập tôi càng tiến bộ.",
      "answers": [
        "The more I practice, the better I get.",
        "The more I practice, the more I improve."
      ],
      "keywords": [
        [
          "the more"
        ],
        [
          "the better",
          "the more"
        ]
      ],
      "note": "Cấu trúc so sánh kép: The + so sánh hơn..., the + so sánh hơn..."
    },
    {
      "id": "q084",
      "partId": "p5",
      "structureId": "s44",
      "vi": "Gọi tôi ngay khi bạn đến.",
      "answers": [
        "Call me as soon as you arrive.",
        "Give me a call as soon as you get there."
      ],
      "keywords": [
        [
          "as soon as"
        ],
        [
          "arrive",
          "get"
        ]
      ],
      "note": "as soon as + S + V (hiện tại đơn chỉ tương lai)."
    },
    {
      "id": "q085",
      "partId": "p5",
      "structureId": "s45",
      "vi": "Dù mệt tôi vẫn đi.",
      "answers": [
        "Even though I'm tired, I'll go.",
        "Even though I am tired, I will still go."
      ],
      "keywords": [
        [
          "even though"
        ],
        [
          "tired"
        ]
      ],
      "note": "Even though + S + V: nhượng bộ (mặc dù)."
    },
    {
      "id": "q086",
      "partId": "p5",
      "structureId": "s46",
      "vi": "Bạn ở lại được, miễn là giữ yên lặng.",
      "answers": [
        "You can stay as long as you're quiet.",
        "You can stay as long as you keep quiet."
      ],
      "keywords": [
        [
          "as long as"
        ],
        [
          "quiet"
        ]
      ],
      "note": "as long as + S + V: điều kiện (miễn là)."
    },
    {
      "id": "q087",
      "partId": "p5",
      "structureId": "s47",
      "vi": "Anh ấy bỏ đi mà không chào ai.",
      "answers": [
        "He left without saying goodbye to anyone.",
        "He walked away without saying hi to anyone."
      ],
      "keywords": [
        [
          "without"
        ],
        [
          "saying"
        ]
      ],
      "note": "without + V-ing: làm gì mà không kèm hành động khác."
    },
    {
      "id": "q088",
      "partId": "p5",
      "structureId": "s48",
      "vi": "Hôm qua tôi đi cắt tóc.",
      "answers": [
        "I had my hair cut yesterday.",
        "I got my hair cut yesterday."
      ],
      "keywords": [
        [
          "had",
          "got"
        ],
        [
          "hair cut"
        ]
      ],
      "note": "Thể nhờ bảo bị động: have/get + something + V3."
    },
    {
      "id": "q089",
      "partId": "p5",
      "structureId": "s49",
      "vi": "Lẽ ra tôi nên gọi cho bạn.",
      "answers": [
        "I should have called you."
      ],
      "keywords": [
        [
          "should have"
        ],
        [
          "called"
        ]
      ],
      "note": "should have + V3: đáng lẽ nên làm gì trong quá khứ nhưng đã không làm."
    },
    {
      "id": "q090",
      "partId": "p5",
      "structureId": "s50",
      "vi": "Nếu có tiền, tôi sẽ đi du lịch.",
      "answers": [
        "If I had money, I'd travel.",
        "If I had money, I would travel."
      ],
      "keywords": [
        [
          "if"
        ],
        [
          "had"
        ],
        [
          "would",
          "'d"
        ]
      ],
      "note": "Câu điều kiện loại 2: If + S + V2, S + would + V."
    },
    {
      "id": "q091",
      "partId": "p5",
      "structureId": "s41",
      "vi": "Cà phê nóng quá, chưa uống được.",
      "answers": [
        "The coffee is too hot to drink.",
        "This coffee is too hot to drink yet."
      ],
      "keywords": [
        [
          "too"
        ],
        [
          "hot"
        ],
        [
          "to drink"
        ]
      ],
      "note": "too + adj + to V."
    },
    {
      "id": "q092",
      "partId": "p5",
      "structureId": "s43",
      "vi": "Món này ăn càng lâu càng thấy ngon.",
      "answers": [
        "The longer you eat this dish, the better it tastes.",
        "The more you eat this dish, the more delicious it gets."
      ],
      "keywords": [
        [
          "the longer",
          "the more"
        ],
        [
          "the better",
          "the more"
        ]
      ],
      "note": "So sánh kép với tính từ/trạng từ."
    },
    {
      "id": "q093",
      "partId": "p5",
      "structureId": "s44",
      "vi": "Nhắn tôi liền khi bạn tới nơi nhé.",
      "answers": [
        "Text me as soon as you arrive.",
        "Message me as soon as you get there."
      ],
      "keywords": [
        [
          "as soon as"
        ],
        [
          "arrive",
          "get"
        ]
      ],
      "note": "as soon as + S + V."
    },
    {
      "id": "q094",
      "partId": "p5",
      "structureId": "s42",
      "vi": "Con bé đủ lớn để tự đi học một mình rồi.",
      "answers": [
        "She's old enough to go to school by herself.",
        "She is old enough to go to school alone."
      ],
      "keywords": [
        [
          "old"
        ],
        [
          "enough"
        ],
        [
          "to"
        ]
      ],
      "note": "adj + enough + to V."
    },
    {
      "id": "q095",
      "partId": "p5",
      "structureId": "s46",
      "vi": "Đi đâu cũng được, miễn là đừng quá xa.",
      "answers": [
        "Anywhere is fine, as long as it's not too far.",
        "We can go anywhere as long as it isn't too far."
      ],
      "keywords": [
        [
          "as long as"
        ],
        [
          "far"
        ]
      ],
      "note": "as long as + S + V."
    },
    {
      "id": "q096",
      "partId": "p5",
      "structureId": "s49",
      "vi": "Lỡ xe buýt rồi, biết vậy dậy sớm hơn.",
      "answers": [
        "I missed the bus, I should have woken up earlier.",
        "I missed the bus; I should have gotten up earlier."
      ],
      "keywords": [
        [
          "should have"
        ],
        [
          "earlier"
        ]
      ],
      "note": "should have + V3 diễn tả sự hối tiếc."
    },
    {
      "id": "q097",
      "partId": "p5",
      "structureId": "s48",
      "vi": "Tôi nhờ bên IT cài lại máy cho tôi rồi.",
      "answers": [
        "I had IT reinstall my computer.",
        "I got my computer reinstalled by IT."
      ],
      "keywords": [
        [
          "had",
          "got"
        ],
        [
          "reinstall",
          "reinstalled"
        ]
      ],
      "note": "Dùng have + O + V (chủ động) hoặc get + O + V3 (bị động)."
    },
    {
      "id": "q098",
      "partId": "p5",
      "structureId": "s50",
      "vi": "Nếu hôm nay xong sớm, tôi sẽ mời cả nhóm đi ăn.",
      "answers": [
        "If we finish early today, I'll treat the whole team to a meal.",
        "If I finished early today, I'd take the whole team out for food."
      ],
      "keywords": [
        [
          "if"
        ],
        [
          "finish",
          "finished"
        ],
        [
          "team"
        ]
      ],
      "note": "Có thể dùng điều kiện loại 1 (khả năng cao) hoặc loại 2 (giả định)."
    },
    {
      "id": "q099",
      "partId": "p5",
      "structureId": "s44",
      "vi": "Xong việc là tôi gửi file cho anh liền.",
      "answers": [
        "I'll send you the file as soon as I finish my work.",
        "As soon as I'm done, I'll send the file to you."
      ],
      "keywords": [
        [
          "as soon as"
        ],
        [
          "send"
        ],
        [
          "file"
        ]
      ],
      "note": "as soon as + S + V."
    },
    {
      "id": "q100",
      "partId": "p5",
      "structureId": "s47",
      "vi": "Cô ấy nộp báo cáo mà không kiểm tra lại nên sai tùm lum.",
      "answers": [
        "She submitted the report without double-checking it, so it was full of mistakes.",
        "She handed in the report without checking it again, so there were tons of errors."
      ],
      "keywords": [
        [
          "without"
        ],
        [
          "checking",
          "double-checking"
        ]
      ],
      "note": "without + V-ing."
    },
    {
      "id": "q101",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi vừa đến quán mà giờ lại muốn về nhà.",
      "answers": [
        "I've just arrived at the cafe, and now I want to go home.",
        "I just got to the coffee shop, and now I want to go home."
      ],
      "keywords": [
        [
          "just"
        ],
        [
          "want to"
        ]
      ],
      "note": "Kết hợp have just + V3 và want to + V."
    },
    {
      "id": "q102",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi đang bận, nhưng mười phút nữa tôi giúp bạn được.",
      "answers": [
        "I'm busy right now, but I'll be able to help you in ten minutes.",
        "I am busy at the moment, but I can help you in 10 minutes."
      ],
      "keywords": [
        [
          "busy"
        ],
        [
          "able to",
          "can"
        ],
        [
          "minutes"
        ]
      ],
      "note": "Kết hợp hiện tại tiếp diễn/trạng thái và be able to."
    },
    {
      "id": "q103",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi sống ở đây ba năm rồi mà vẫn ước gì mình rành đường hơn.",
      "answers": [
        "I've lived here for three years, yet I still wish I knew the roads better.",
        "I have lived here for 3 years, and I still wish I knew my way around better."
      ],
      "keywords": [
        [
          "for"
        ],
        [
          "wish"
        ],
        [
          "knew"
        ]
      ],
      "note": "Kết hợp hiện tại hoàn thành (for 3 years) và wish + V2."
    },
    {
      "id": "q104",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi định gọi cà phê, nhưng thật ra tôi thích uống trà hơn.",
      "answers": [
        "I'm going to order coffee, but actually I'd rather drink tea.",
        "I was going to get coffee, but I'd actually rather have tea."
      ],
      "keywords": [
        [
          "going to"
        ],
        [
          "rather"
        ]
      ],
      "note": "Kết hợp be going to và would rather."
    },
    {
      "id": "q105",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Trông bạn mệt lắm rồi, nghỉ một chút đi.",
      "answers": [
        "You look really tired, you should take a break.",
        "You look exhausted, you should get some rest."
      ],
      "keywords": [
        [
          "tired",
          "exhausted"
        ],
        [
          "should"
        ]
      ],
      "note": "Kết hợp tính từ chỉ trạng thái và lời khuyên should."
    },
    {
      "id": "q106",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Từ sáng đến giờ tôi chưa được ngồi, ước gì được nghỉ cả ngày.",
      "answers": [
        "I haven't sat down since this morning, I wish I could take the whole day off.",
        "I haven't had a chance to sit since morning; I wish I could rest all day."
      ],
      "keywords": [
        [
          "since"
        ],
        [
          "wish"
        ],
        [
          "could"
        ]
      ],
      "note": "Kết hợp hiện tại hoàn thành phủ định + since và wish + could."
    },
    {
      "id": "q107",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Hồi trước cuối tuần tôi toàn ở nhà, giờ thì thấy muốn ra ngoài hơn.",
      "answers": [
        "I used to stay home every weekend, but now I feel like going out more.",
        "I used to stay in on weekends, now I feel like going out more."
      ],
      "keywords": [
        [
          "used to"
        ],
        [
          "feel like"
        ]
      ],
      "note": "Kết hợp used to + V và feel like + V-ing."
    },
    {
      "id": "q108",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi đang đi chợ thì nhớ ra là phải gọi cho mẹ.",
      "answers": [
        "I was shopping at the market when I remembered I had to call my mom.",
        "I was going to the market when I remembered I have to call mom."
      ],
      "keywords": [
        [
          "was"
        ],
        [
          "when"
        ],
        [
          "had to",
          "have to"
        ]
      ],
      "note": "Kết hợp quá khứ tiếp diễn + when và have/had to + V."
    },
    {
      "id": "q109",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Bạn ăn chưa? Nếu chưa thì mình nên tìm quán nào đó đi.",
      "answers": [
        "Have you eaten yet? If not, we should find somewhere to eat.",
        "Have you eaten yet? If not, we should look for a restaurant."
      ],
      "keywords": [
        [
          "have"
        ],
        [
          "yet"
        ],
        [
          "should"
        ]
      ],
      "note": "Kết hợp Have you + V3 + yet và should + V."
    },
    {
      "id": "q110",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Cái áo này tôi muốn mua lắm, nhưng chắc để lần sau, hôm nay tôi chỉ đi ngắm thôi.",
      "answers": [
        "I really want to buy this shirt, but I'll probably leave it for next time; I'm just window-shopping today.",
        "I want to buy this shirt so much, but I'll probably get it next time, today I'm just looking around."
      ],
      "keywords": [
        [
          "want to"
        ],
        [
          "probably"
        ]
      ],
      "note": "Kết hợp want to và will probably."
    },
    {
      "id": "q111",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi vừa sửa xong lỗi đăng nhập, nhưng anh nên kiểm tra lại trước khi báo khách.",
      "answers": [
        "I've just fixed the login bug, but you should double-check it before informing the client.",
        "I have just fixed the login issue, but you should check it again before notifying the customer."
      ],
      "keywords": [
        [
          "just"
        ],
        [
          "fixed"
        ],
        [
          "should"
        ]
      ],
      "note": "Kết hợp have just + V3 và should + V."
    },
    {
      "id": "q112",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi đang làm báo cáo, chắc tối nay phải ở lại làm thêm.",
      "answers": [
        "I'm working on the report, so I'll probably have to stay late tonight.",
        "I am doing the report, I will probably have to work overtime tonight."
      ],
      "keywords": [
        [
          "working",
          "doing"
        ],
        [
          "probably"
        ],
        [
          "have to"
        ]
      ],
      "note": "Kết hợp hiện tại tiếp diễn và will probably have to."
    },
    {
      "id": "q113",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi làm ở công ty này hai năm rồi mà vẫn ước gì được làm từ xa.",
      "answers": [
        "I've worked at this company for two years, and I still wish I could work remotely.",
        "I have worked here for 2 years, yet I still wish I could work from home."
      ],
      "keywords": [
        [
          "for"
        ],
        [
          "wish"
        ],
        [
          "could"
        ]
      ],
      "note": "Kết hợp hiện tại hoàn thành và wish + could."
    },
    {
      "id": "q114",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Em định gửi file sau cuộc họp, anh có muốn xem trước không?",
      "answers": [
        "I'm going to send the file after the meeting, would you like to review it first?",
        "I am going to send the file after the meeting; do you want to check it beforehand?"
      ],
      "keywords": [
        [
          "going to"
        ],
        [
          "like to",
          "want to"
        ]
      ],
      "note": "Kết hợp be going to và would you like to / do you want to."
    },
    {
      "id": "q115",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Hôm qua tôi đang ngồi họp thì máy chủ sập, thế là phải chạy về sửa.",
      "answers": [
        "Yesterday I was in a meeting when the server crashed, so I had to rush back to fix it.",
        "I was having a meeting yesterday when the server went down, so I had to run back and fix it."
      ],
      "keywords": [
        [
          "was"
        ],
        [
          "when"
        ],
        [
          "had to"
        ]
      ],
      "note": "Kết hợp quá khứ tiếp diễn + when và had to."
    },
    {
      "id": "q116",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi đang đứng đợi xe buýt thì trời mưa, giờ ướt hết, chỉ muốn tắm cho nhanh.",
      "answers": [
        "I was waiting for the bus when it rained, now I'm all wet and just feel like taking a quick shower.",
        "I was waiting for the bus when it started raining; now I'm soaked and just want to shower quickly."
      ],
      "keywords": [
        [
          "was waiting"
        ],
        [
          "when"
        ],
        [
          "feel like",
          "want to"
        ]
      ],
      "note": "Kết hợp quá khứ tiếp diễn và feel like / want to."
    },
    {
      "id": "q117",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi chưa ăn trưa, ước gì có thể ghé quán phở dưới lầu mà không phải xếp hàng.",
      "answers": [
        "I haven't had lunch yet, I wish I could drop by the pho place downstairs without waiting in line.",
        "I haven't eaten lunch, I wish I could stop by the pho shop downstairs without queuing."
      ],
      "keywords": [
        [
          "haven't"
        ],
        [
          "wish"
        ],
        [
          "could"
        ]
      ],
      "note": "Kết hợp hiện tại hoàn thành phủ định và wish + could."
    },
    {
      "id": "q118",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Có lẽ tuần sau tôi sẽ đi Đà Lạt, nhưng còn phải xem sếp có cho nghỉ không.",
      "answers": [
        "I'll probably go to Da Lat next week, but I still have to see if my boss approves my leave.",
        "I will probably visit Da Lat next week, though I have to check if my boss lets me take time off."
      ],
      "keywords": [
        [
          "probably"
        ],
        [
          "have to"
        ]
      ],
      "note": "Kết hợp will probably và have to."
    },
    {
      "id": "q119",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Tôi vừa nói chuyện với khách xong, giờ anh có thể gọi lại cho họ được rồi.",
      "answers": [
        "I've just finished talking to the client, so you can call them back now.",
        "I've just spoken with the customer, now you're able to call them back."
      ],
      "keywords": [
        [
          "just"
        ],
        [
          "can",
          "able to"
        ]
      ],
      "note": "Kết hợp have just + V3 và can / be able to."
    },
    {
      "id": "q120",
      "partId": "p6",
      "structureId": "s51",
      "vi": "Hồi mới chuyển đến đây tôi hay lạc đường, giờ thì tôi chỉ đường cho người khác được rồi.",
      "answers": [
        "When I first moved here I used to get lost a lot, now I can give directions to others.",
        "I used to get lost often when I just moved here, but now I'm able to show others the way."
      ],
      "keywords": [
        [
          "used to"
        ],
        [
          "can",
          "able to"
        ]
      ],
      "note": "Kết hợp used to và can / be able to."
    },
    {
      "id": "q121",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi quen thức khuya rồi, nhưng không nghĩ nó tốt cho sức khỏe.",
      "answers": [
        "I'm used to staying up late, but I don't think it's good for my health.",
        "I am used to staying up late, though I don't think it's healthy."
      ],
      "keywords": [
        [
          "used to"
        ],
        [
          "don't think"
        ]
      ],
      "note": "Kết hợp be used to + V-ing và I don't think."
    },
    {
      "id": "q122",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Hình như cô ấy cứ nhắn tin hoài, chắc đang rảnh.",
      "answers": [
        "It seems like she keeps texting, she must be free.",
        "It seems like she keeps messaging non-stop, she's probably free."
      ],
      "keywords": [
        [
          "seems like"
        ],
        [
          "keeps"
        ]
      ],
      "note": "Kết hợp It seems like và keep + V-ing."
    },
    {
      "id": "q123",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi nghĩ mình sẽ dành cuối tuần đi cà phê, còn tùy hôm đó có mưa không.",
      "answers": [
        "I think I'll spend the weekend hanging out at cafes, it depends on whether it rains.",
        "I think I will spend this weekend going for coffee, depending on if it rains."
      ],
      "keywords": [
        [
          "think"
        ],
        [
          "spend"
        ],
        [
          "depends on"
        ]
      ],
      "note": "Kết hợp I think, spend + time + V-ing và It depends on."
    },
    {
      "id": "q124",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi không chắc mình có quen được với việc dậy sớm không, nhưng sẽ thử.",
      "answers": [
        "I'm not sure if I can get used to waking up early, but I'll try.",
        "I'm not sure whether I'll get used to getting up early, but I will give it a shot."
      ],
      "keywords": [
        [
          "not sure"
        ],
        [
          "get used to"
        ]
      ],
      "note": "Kết hợp I'm not sure if/whether và get used to + V-ing."
    },
    {
      "id": "q125",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Theo tôi biết, quán đó mất khoảng mười lăm phút đi bộ, mà tôi cũng không chắc lắm.",
      "answers": [
        "As far as I know, it takes about fifteen minutes to walk to that place, though I'm not too sure.",
        "As far as I know, that shop takes around 15 minutes on foot, but I'm not entirely sure."
      ],
      "keywords": [
        [
          "far as I know"
        ],
        [
          "takes"
        ],
        [
          "not"
        ]
      ],
      "note": "Kết hợp As far as I know, It takes... và I'm not sure."
    },
    {
      "id": "q126",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Hồi trước tôi nghĩ mình không thể sống ở thành phố, giờ thì quen rồi.",
      "answers": [
        "I used to think I couldn't live in the city, but now I'm used to it.",
        "I used to think that I couldn't handle city life, now I'm used to it."
      ],
      "keywords": [
        [
          "used to think"
        ],
        [
          "used to"
        ]
      ],
      "note": "Kết hợp I used to think và be used to."
    },
    {
      "id": "q127",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi háo hức đi chơi lắm, nhưng vấn đề là tôi đang bận làm bài.",
      "answers": [
        "I can't wait to hang out, but the thing is I'm busy doing my homework.",
        "I can't wait to go out, the thing is I'm busy studying."
      ],
      "keywords": [
        [
          "can't wait"
        ],
        [
          "thing is"
        ],
        [
          "busy"
        ]
      ],
      "note": "Kết hợp I can't wait to, The thing is và be busy + V-ing."
    },
    {
      "id": "q128",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Có vẻ như trời sắp mưa, vậy nên đừng đứng ngoài đó nữa.",
      "answers": [
        "It seems like it's about to rain, so stop standing out there.",
        "It seems like it is about to rain, so don't stand outside anymore."
      ],
      "keywords": [
        [
          "seems like"
        ],
        [
          "about to"
        ],
        [
          "stop"
        ]
      ],
      "note": "Kết hợp It seems like, be about to và stop + V-ing."
    },
    {
      "id": "q129",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi mong được gặp bạn, nhưng tuần này tôi bận họp suốt.",
      "answers": [
        "I look forward to seeing you, but I'm busy with meetings all week.",
        "I look forward to meeting you, though I've been busy attending meetings this week."
      ],
      "keywords": [
        [
          "look forward to"
        ],
        [
          "busy"
        ]
      ],
      "note": "Kết hợp I look forward to + V-ing và be busy."
    },
    {
      "id": "q130",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Cuối cùng tôi nghĩ mình nên ở nhà, vì chắc đi ra ngoài giờ này kẹt xe lắm.",
      "answers": [
        "In the end, I think I should stay home, because going out now will probably be super congested.",
        "I ended up thinking I should stay in, as traffic must be terrible right now."
      ],
      "keywords": [
        [
          "think"
        ],
        [
          "should"
        ],
        [
          "stay"
        ]
      ],
      "note": "Kết hợp I think + should với bối cảnh quyết định."
    },
    {
      "id": "q131",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi nghĩ mình đang dần quen với công việc mới, dù chưa chắc lắm.",
      "answers": [
        "I think I'm getting used to my new job, though I'm not completely sure.",
        "I think I am getting used to the new job, even though I'm not 100% sure."
      ],
      "keywords": [
        [
          "think"
        ],
        [
          "getting used to"
        ],
        [
          "not"
        ]
      ],
      "note": "Kết hợp I think, get used to và I'm not sure."
    },
    {
      "id": "q132",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Anh ấy mất cả tiếng mới tới nơi, có vẻ đường kẹt thật.",
      "answers": [
        "It took him a whole hour to get here, it seems like traffic is really bad.",
        "He spent an hour getting here, it seems like the roads are really jammed."
      ],
      "keywords": [
        [
          "took",
          "spent"
        ],
        [
          "seems like"
        ]
      ],
      "note": "Kết hợp It took / spend và It seems like."
    },
    {
      "id": "q133",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi nóng lòng muốn nghỉ ngơi, mà vấn đề là còn cả đống việc chưa xong.",
      "answers": [
        "I can't wait to get some rest, but the thing is I still have tons of unfinished work.",
        "I can't wait to rest, the thing is there's still a pile of work left."
      ],
      "keywords": [
        [
          "can't wait"
        ],
        [
          "thing is"
        ]
      ],
      "note": "Kết hợp I can't wait to và The thing is."
    },
    {
      "id": "q134",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Hồi trước tôi cứ nghĩ phải nói đúng ngữ pháp mới được, giờ thì cứ nói thôi.",
      "answers": [
        "I used to think I had to speak with perfect grammar, now I just keep talking.",
        "I used to think that I needed to use correct grammar, now I just speak."
      ],
      "keywords": [
        [
          "used to think"
        ],
        [
          "keep",
          "just"
        ]
      ],
      "note": "Kết hợp I used to think và hành động hiện tại."
    },
    {
      "id": "q135",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Em nghĩ bên mình nên dừng tranh cãi và thử cách khác đi anh.",
      "answers": [
        "I think we should stop arguing and try another approach.",
        "I think we should stop arguing and try a different way."
      ],
      "keywords": [
        [
          "think"
        ],
        [
          "stop arguing"
        ]
      ],
      "note": "Kết hợp I think và stop + V-ing."
    },
    {
      "id": "q136",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Theo như tôi biết thì lỗi này vẫn chưa sửa, và có vẻ mất thêm vài ngày.",
      "answers": [
        "As far as I know, this bug hasn't been fixed yet, and it seems like it'll take a few more days.",
        "As far as I know, the error is still unfixed, and it seems like it will take a couple more days."
      ],
      "keywords": [
        [
          "far as I know"
        ],
        [
          "seems like"
        ],
        [
          "take"
        ]
      ],
      "note": "Kết hợp As far as I know, It seems like và take + time."
    },
    {
      "id": "q137",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi chưa chắc có tăng ca không, còn tùy bên khách có phản hồi sớm không.",
      "answers": [
        "I'm not sure if I'll work overtime, it depends on whether the client replies early.",
        "I'm not sure whether I'm working overtime, it depends on if the customer gets back soon."
      ],
      "keywords": [
        [
          "not sure"
        ],
        [
          "depends on"
        ]
      ],
      "note": "Kết hợp I'm not sure if/whether và It depends on."
    },
    {
      "id": "q138",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Anh ấy bận làm báo cáo, có vẻ sắp xong rồi, nên chắc anh đợi thêm chút nhé.",
      "answers": [
        "He's busy working on the report, it seems like he's about to finish, so you should probably wait a bit.",
        "He is busy doing the report and seems like he's about to be done, so maybe wait a little longer."
      ],
      "keywords": [
        [
          "busy"
        ],
        [
          "seems like"
        ],
        [
          "about to"
        ]
      ],
      "note": "Kết hợp be busy + V-ing, It seems like và be about to."
    },
    {
      "id": "q139",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi mong sớm được họp với bên mình, vì nghĩ vấn đề này cần bàn gấp.",
      "answers": [
        "I look forward to meeting with your team soon, as I think this issue needs urgent discussion.",
        "I look forward to having a meeting with you guys soon, because I think we need to discuss this urgently."
      ],
      "keywords": [
        [
          "look forward to"
        ],
        [
          "think"
        ]
      ],
      "note": "Kết hợp I look forward to + V-ing và I think."
    },
    {
      "id": "q140",
      "partId": "p7",
      "structureId": "s52",
      "vi": "Tôi không nghĩ mình sẽ kịp, vì xe buýt sắp chạy rồi mà tôi còn chưa ra tới bến.",
      "answers": [
        "I don't think I'll make it, because the bus is about to leave and I haven't even reached the stop.",
        "I don't think I'm going to make it in time, as the bus is about to depart and I'm not at the station yet."
      ],
      "keywords": [
        [
          "don't think"
        ],
        [
          "about to"
        ]
      ],
      "note": "Kết hợp I don't think và be about to."
    },
    {
      "id": "q141",
      "partId": "p8",
      "structureId": "s53",
      "vi": "À mà này, tối nay mấy giờ mình gặp nhau nhỉ?",
      "answers": [
        "By the way, what time are we meeting tonight?",
        "By the way, what time do we meet tonight?"
      ],
      "keywords": [
        [
          "by the way"
        ]
      ],
      "note": "By the way: dùng để chuyển sang chủ đề hoặc câu hỏi sực nhớ ra."
    },
    {
      "id": "q142",
      "partId": "p8",
      "structureId": "s53",
      "vi": "Không đời nào! Chuyện đó không thể xảy ra được.",
      "answers": [
        "No way! That can't happen.",
        "No way! That's impossible."
      ],
      "keywords": [
        [
          "no way"
        ]
      ],
      "note": "No way!: bày tỏ sự ngạc nhiên hoặc phản đối mạnh mẽ."
    },
    {
      "id": "q143",
      "partId": "p8",
      "structureId": "s53",
      "vi": "Nghe cũng hợp lý đấy, chốt phương án này đi.",
      "answers": [
        "Fair enough, let's go with this option.",
        "That makes sense, let's go with this plan."
      ],
      "keywords": [
        [
          "fair enough",
          "makes sense"
        ]
      ],
      "note": "Fair enough / That makes sense: đồng tình vì thấy hợp lý."
    },
    {
      "id": "q144",
      "partId": "p8",
      "structureId": "s53",
      "vi": "Tùy bạn quyết định thôi, tôi sao cũng được.",
      "answers": [
        "It's up to you, I'm fine with anything.",
        "It's up to you, whatever works for you."
      ],
      "keywords": [
        [
          "up to you"
        ]
      ],
      "note": "It's up to you: nhường quyền quyết định cho đối phương."
    },
    {
      "id": "q145",
      "partId": "p8",
      "structureId": "s53",
      "vi": "Xét cho cùng thì sức khỏe vẫn là quan trọng nhất.",
      "answers": [
        "At the end of the day, health is still the most important thing.",
        "At the end of the day, your health matters most."
      ],
      "keywords": [
        [
          "end of the day"
        ]
      ],
      "note": "At the end of the day: dùng để chốt lại điều cốt lõi nhất."
    },
    {
      "id": "q146",
      "partId": "p8",
      "structureId": "s53",
      "vi": "Nói ngắn gọn là dự án này bị dời sang tuần sau rồi.",
      "answers": [
        "Long story short, this project has been postponed to next week.",
        "Long story short, the project was pushed to next week."
      ],
      "keywords": [
        [
          "long story short"
        ]
      ],
      "note": "Long story short: tóm tắt nhanh diễn biến dài dòng."
    },
    {
      "id": "q147",
      "partId": "p8",
      "structureId": "s53",
      "vi": "Tạm thời thì mình cứ dùng cách này trước đã.",
      "answers": [
        "For the time being, let's just use this method first.",
        "Let's stick with this approach for the time being."
      ],
      "keywords": [
        [
          "for the time being"
        ]
      ],
      "note": "For the time being: trong giai đoạn hiện tại / tạm thời."
    },
    {
      "id": "q148",
      "partId": "p8",
      "structureId": "s53",
      "vi": "Tôi đang trên đường đến rồi, khoảng 5 phút nữa tới.",
      "answers": [
        "I'm on my way, I'll be there in about 5 minutes.",
        "I am on my way, arriving in 5 minutes."
      ],
      "keywords": [
        [
          "on my way"
        ]
      ],
      "note": "I'm on my way: báo cho người khác biết mình đang di chuyển tới."
    },
    {
      "id": "q149",
      "partId": "p8",
      "structureId": "s54",
      "vi": "Cuối cùng tôi cũng tìm ra nguyên nhân gây lỗi rồi.",
      "answers": [
        "I finally found out what caused the bug.",
        "I've finally found out the cause of the error."
      ],
      "keywords": [
        [
          "found out"
        ]
      ],
      "note": "find out: phát hiện, tìm ra thông tin/sự thật."
    },
    {
      "id": "q150",
      "partId": "p8",
      "structureId": "s54",
      "vi": "Đừng lo, tôi sẽ tìm cách giải quyết chuyện này.",
      "answers": [
        "Don't worry, I'll figure it out.",
        "Don't worry, I will figure out how to solve this."
      ],
      "keywords": [
        [
          "figure"
        ],
        [
          "out"
        ]
      ],
      "note": "figure out: suy nghĩ để hiểu hoặc tìm ra cách giải quyết."
    },
    {
      "id": "q151",
      "partId": "p8",
      "structureId": "s54",
      "vi": "Cả nhóm cần nghĩ ra một ý tưởng mới cho chiến dịch này.",
      "answers": [
        "The team needs to come up with a new idea for this campaign.",
        "We need to come up with a fresh idea for the campaign."
      ],
      "keywords": [
        [
          "come up with"
        ]
      ],
      "note": "come up with: nảy ra, nghĩ ra ý tưởng/kế hoạch."
    },
    {
      "id": "q152",
      "partId": "p8",
      "structureId": "s54",
      "vi": "Tôi không thể chịu đựng được tiếng ồn này thêm nữa.",
      "answers": [
        "I can't put up with this noise anymore.",
        "I cannot put up with this noise any longer."
      ],
      "keywords": [
        [
          "put up with"
        ]
      ],
      "note": "put up with: chịu đựng điều gì khó chịu."
    },
    {
      "id": "q153",
      "partId": "p8",
      "structureId": "s54",
      "vi": "Anh ấy hòa thuận với tất cả đồng nghiệp trong phòng.",
      "answers": [
        "He gets along well with all his colleagues in the department.",
        "He gets along with everyone in the office."
      ],
      "keywords": [
        [
          "get along",
          "gets along"
        ]
      ],
      "note": "get along (well) with: có mối quan hệ tốt với ai."
    },
    {
      "id": "q154",
      "partId": "p8",
      "structureId": "s54",
      "vi": "Nhanh lên, chúng ta sắp hết thời gian rồi!",
      "answers": [
        "Hurry up, we're running out of time!",
        "Quick, we are running out of time!"
      ],
      "keywords": [
        [
          "running out of"
        ]
      ],
      "note": "run out of: cạn kiệt, hết sạch (thời gian, tiền bạc, nguyên liệu)."
    },
    {
      "id": "q155",
      "partId": "p8",
      "structureId": "s54",
      "vi": "Hóa ra bài kiểm tra dễ hơn tôi tưởng.",
      "answers": [
        "The test turned out to be easier than I thought.",
        "It turned out that the exam was easier than I expected."
      ],
      "keywords": [
        [
          "turned out"
        ]
      ],
      "note": "turn out: hóa ra là, kết quả cho thấy."
    },
    {
      "id": "q156",
      "partId": "p8",
      "structureId": "s54",
      "vi": "Đừng bỏ cuộc, bạn sắp làm được rồi!",
      "answers": [
        "Don't give up, you're almost there!",
        "Don't give up, you're about to make it!"
      ],
      "keywords": [
        [
          "give up"
        ]
      ],
      "note": "give up: từ bỏ."
    }
  ],
  "reviews": [
    {
      "id": "r12",
      "name": "Ôn Phần 1–2 (Thì & Mong muốn)",
      "sourcePartIds": [
        "p1",
        "p2"
      ],
      "count": 10
    },
    {
      "id": "r34",
      "name": "Ôn Phần 3–4 (Thói quen & Ý kiến)",
      "sourcePartIds": [
        "p3",
        "p4"
      ],
      "count": 10
    },
    {
      "id": "r58",
      "name": "Ôn Phần 5 & 8 (Câu phức & Cụm từ)",
      "sourcePartIds": [
        "p5",
        "p8"
      ],
      "count": 10
    },
    {
      "id": "rMix",
      "name": "Ôn Câu ghép tổng hợp (Phần 6–7)",
      "sourcePartIds": [
        "p6",
        "p7"
      ],
      "count": 10
    },
    {
      "id": "rAll",
      "name": "Ôn tổng hợp toàn bộ",
      "sourcePartIds": [
        "p1",
        "p2",
        "p3",
        "p4",
        "p5",
        "p6",
        "p7",
        "p8"
      ],
      "count": 16,
      "perPart": 2
    }
  ]
};
