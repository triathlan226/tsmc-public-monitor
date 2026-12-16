window.TSMC_DASHBOARD_DATA = {
  "metadata": {
    "title": "台積電公開資訊監控 Dashboard 資料",
    "company": "Taiwan Semiconductor Manufacturing Company Limited",
    "ticker_tw": "2330.TW",
    "ticker_us": "TSM",
    "generated_at": "2026-12-16T17:38:32+08:00",
    "timezone": "Asia/Taipei",
    "monitoring_window": {
      "start": "2026-05-19",
      "end": "2026-05-26"
    },
    "coverage_note": "最近一週內若無新的月營收、財報或法說會公告，採用最近一期官方公開資料並以 latest_available 標示。所有資料均來自公開來源。",
    "data_pipeline": {
      "canonical_json": "data/data.json",
      "browser_data_js": "data/data.js",
      "google_sheet_events_configured": true,
      "google_sheet_watchlist_configured": true,
      "google_sheet_mops_configured": true,
      "yahoo_ticker": "2330.TW",
      "twse_stock_code": "2330"
    },
    "last_pipeline_run": {
      "ran_at": "2026-12-16T17:39:29+08:00",
      "log": [
        "Yahoo Finance updated for 2330.TW",
        "TWSE T86 institutional trading history updated for 2330",
        "TSMC monthly revenue history skipped: HTTP Error 403: Forbidden",
        "MOPS material info skipped: 115/12: MOPS security block | 115/10: MOPS security block | 115/09: MOPS security block",
        "Google Sheet events merged: 0",
        "Google Sheet MOPS events merged: 20",
        "Google Sheet watchlist rows: 12"
      ]
    }
  },
  "analyst_view": {
    "stance": "正向但估值敏感",
    "confidence": "medium-high",
    "summary": [
      "AI/HPC 仍是主軸：1Q26 HPC 佔營收 61%，先進製程 7nm 以下佔晶圓營收 74%，Q2 營收指引維持高檔。",
      "技術面延續領先：公開資訊顯示 2nm、A16、A13/A12 與 CoWoS/SoIC 路線持續推進，AMD 也宣布 Venice 於台灣採用台積電 2nm 進入量產爬坡。",
      "資本支出與海外擴產是雙面刃：董事會核准約 US$31.284bn 資本預算與不超過 US$20bn 對 TSMC Arizona 增資，支持長期產能，但海外執行、成本與政策風險需追蹤。",
      "股價已反映部分樂觀：TWSE 5/25 收盤 2310 元，靠近一年高點；5/26 盤中回落至 2290 元，顯示短線對估值與新聞消化較敏感。"
    ],
    "morning_brief": "早會重點：維持 AI 供應鏈核心受益者視角，短線看 5 月營收、CoWoS 供需缺口、Arizona 建廠節奏與華為/出口管制新聞對情緒的擾動。"
  },
  "market_snapshot": {
    "as_of": "2026-05-26",
    "currency": "TWD",
    "last_official_close": {
      "date": "2026-05-25",
      "close": 2310,
      "change": 55,
      "change_percent": 2.44,
      "volume_shares": 28250944,
      "source_id": "SRC_TWSE_2330_PDF"
    },
    "intraday_snapshot": {
      "date": "2026-05-26",
      "price": 2290,
      "change": -20,
      "change_percent": -0.87,
      "open": 2320,
      "high": 2325,
      "low": 2290,
      "previous_close": 2310,
      "turnover_twd_billion": 13.678,
      "source_id": "SRC_PCHOME_2330"
    },
    "weekly_prices": [
      {
        "date": "2026-05-19",
        "close": 2205,
        "volume_shares": 45585931
      },
      {
        "date": "2026-05-20",
        "close": 2185,
        "volume_shares": 38332945
      },
      {
        "date": "2026-05-21",
        "close": 2230,
        "volume_shares": 24929331
      },
      {
        "date": "2026-05-22",
        "close": 2255,
        "volume_shares": 26823133
      },
      {
        "date": "2026-05-25",
        "close": 2310,
        "volume_shares": 28250944
      }
    ],
    "one_week_close_change_percent": 4.76,
    "one_year_high": 2345,
    "one_year_low": 1065,
    "pe_ratio": 31.06,
    "yahoo_finance": {
      "as_of": "2026-12-16T17:38:33+08:00",
      "ticker": "2330.TW",
      "daily": {
        "symbol": "2330.TW",
        "currency": "TWD",
        "exchange_name": "TAI",
        "instrument_type": "EQUITY",
        "regular_market_price": 2020.0,
        "previous_close": 2110.0,
        "range": "5d",
        "interval": "1d",
        "points": [
          {
            "datetime": "2026-12-10T09:00:00+08:00",
            "close": 2110.0,
            "volume": 23894428
          },
          {
            "datetime": "2026-12-11T09:00:00+08:00",
            "close": 2010.0,
            "volume": 32852446
          },
          {
            "datetime": "2026-12-14T09:00:00+08:00",
            "close": 2050.0,
            "volume": 26770209
          },
          {
            "datetime": "2026-12-15T09:00:00+08:00",
            "close": 2000.0,
            "volume": 32329637
          },
          {
            "datetime": "2026-12-16T09:00:00+08:00",
            "close": 2020.0,
            "volume": 39453681
          }
        ],
        "source_url": "https://finance.yahoo.com/quote/2330.TW",
        "retrieved_at": "2026-12-16T17:38:33+08:00"
      },
      "intraday": {
        "symbol": "2330.TW",
        "currency": "TWD",
        "exchange_name": "TAI",
        "instrument_type": "EQUITY",
        "regular_market_price": 2020.0,
        "previous_close": 2000.0,
        "range": "1d",
        "interval": "5m",
        "points": [
          {
            "datetime": "2026-12-16T09:00:00+08:00",
            "close": 1970.0,
            "volume": 1270447
          },
          {
            "datetime": "2026-12-16T09:05:00+08:00",
            "close": 1975.0,
            "volume": 1043248
          },
          {
            "datetime": "2026-12-16T09:10:00+08:00",
            "close": 1975.0,
            "volume": 878940
          },
          {
            "datetime": "2026-12-16T09:15:00+08:00",
            "close": 1975.0,
            "volume": 741053
          },
          {
            "datetime": "2026-12-16T09:20:00+08:00",
            "close": 1965.0,
            "volume": 1613493
          },
          {
            "datetime": "2026-12-16T09:25:00+08:00",
            "close": 1975.0,
            "volume": 1090258
          },
          {
            "datetime": "2026-12-16T09:30:00+08:00",
            "close": 1970.0,
            "volume": 293207
          },
          {
            "datetime": "2026-12-16T09:35:00+08:00",
            "close": 1965.0,
            "volume": 807153
          },
          {
            "datetime": "2026-12-16T09:40:00+08:00",
            "close": 1960.0,
            "volume": 363750
          },
          {
            "datetime": "2026-12-16T09:45:00+08:00",
            "close": 1965.0,
            "volume": 410886
          },
          {
            "datetime": "2026-12-16T09:50:00+08:00",
            "close": 1970.0,
            "volume": 790583
          },
          {
            "datetime": "2026-12-16T09:55:00+08:00",
            "close": 1970.0,
            "volume": 666278
          },
          {
            "datetime": "2026-12-16T10:00:00+08:00",
            "close": 1980.0,
            "volume": 665841
          },
          {
            "datetime": "2026-12-16T10:05:00+08:00",
            "close": 1985.0,
            "volume": 820163
          },
          {
            "datetime": "2026-12-16T10:10:00+08:00",
            "close": 1990.0,
            "volume": 603499
          },
          {
            "datetime": "2026-12-16T10:15:00+08:00",
            "close": 2000.0,
            "volume": 922901
          },
          {
            "datetime": "2026-12-16T10:20:00+08:00",
            "close": 1990.0,
            "volume": 844689
          },
          {
            "datetime": "2026-12-16T10:25:00+08:00",
            "close": 1990.0,
            "volume": 359331
          },
          {
            "datetime": "2026-12-16T10:30:00+08:00",
            "close": 1985.0,
            "volume": 392444
          },
          {
            "datetime": "2026-12-16T10:35:00+08:00",
            "close": 1990.0,
            "volume": 263659
          },
          {
            "datetime": "2026-12-16T10:40:00+08:00",
            "close": 1990.0,
            "volume": 302705
          },
          {
            "datetime": "2026-12-16T10:45:00+08:00",
            "close": 2000.0,
            "volume": 613530
          },
          {
            "datetime": "2026-12-16T10:50:00+08:00",
            "close": 2000.0,
            "volume": 487357
          },
          {
            "datetime": "2026-12-16T10:55:00+08:00",
            "close": 2000.0,
            "volume": 249724
          },
          {
            "datetime": "2026-12-16T11:00:00+08:00",
            "close": 2015.0,
            "volume": 1345064
          },
          {
            "datetime": "2026-12-16T11:05:00+08:00",
            "close": 2015.0,
            "volume": 234540
          },
          {
            "datetime": "2026-12-16T11:10:00+08:00",
            "close": 2020.0,
            "volume": 512185
          },
          {
            "datetime": "2026-12-16T11:15:00+08:00",
            "close": 2020.0,
            "volume": 568220
          },
          {
            "datetime": "2026-12-16T11:20:00+08:00",
            "close": 2015.0,
            "volume": 291096
          },
          {
            "datetime": "2026-12-16T11:25:00+08:00",
            "close": 2015.0,
            "volume": 337492
          },
          {
            "datetime": "2026-12-16T11:30:00+08:00",
            "close": 2015.0,
            "volume": 343104
          },
          {
            "datetime": "2026-12-16T11:35:00+08:00",
            "close": 2025.0,
            "volume": 478724
          },
          {
            "datetime": "2026-12-16T11:40:00+08:00",
            "close": 2015.0,
            "volume": 520370
          },
          {
            "datetime": "2026-12-16T11:45:00+08:00",
            "close": 2015.0,
            "volume": 218848
          },
          {
            "datetime": "2026-12-16T11:50:00+08:00",
            "close": 2010.0,
            "volume": 332348
          },
          {
            "datetime": "2026-12-16T11:55:00+08:00",
            "close": 2015.0,
            "volume": 177106
          },
          {
            "datetime": "2026-12-16T12:00:00+08:00",
            "close": 2015.0,
            "volume": 426938
          },
          {
            "datetime": "2026-12-16T12:05:00+08:00",
            "close": 2015.0,
            "volume": 103218
          },
          {
            "datetime": "2026-12-16T12:10:00+08:00",
            "close": 2010.0,
            "volume": 229861
          },
          {
            "datetime": "2026-12-16T12:15:00+08:00",
            "close": 2010.0,
            "volume": 151285
          },
          {
            "datetime": "2026-12-16T12:20:00+08:00",
            "close": 2015.0,
            "volume": 548970
          },
          {
            "datetime": "2026-12-16T12:25:00+08:00",
            "close": 2015.0,
            "volume": 382926
          },
          {
            "datetime": "2026-12-16T12:30:00+08:00",
            "close": 2020.0,
            "volume": 324549
          },
          {
            "datetime": "2026-12-16T12:35:00+08:00",
            "close": 2020.0,
            "volume": 324835
          },
          {
            "datetime": "2026-12-16T12:40:00+08:00",
            "close": 2010.0,
            "volume": 516172
          },
          {
            "datetime": "2026-12-16T12:45:00+08:00",
            "close": 2015.0,
            "volume": 495697
          },
          {
            "datetime": "2026-12-16T12:50:00+08:00",
            "close": 2015.0,
            "volume": 272063
          },
          {
            "datetime": "2026-12-16T12:55:00+08:00",
            "close": 2020.0,
            "volume": 722795
          },
          {
            "datetime": "2026-12-16T13:00:00+08:00",
            "close": 2015.0,
            "volume": 633947
          },
          {
            "datetime": "2026-12-16T13:05:00+08:00",
            "close": 2010.0,
            "volume": 582004
          },
          {
            "datetime": "2026-12-16T13:10:00+08:00",
            "close": 2020.0,
            "volume": 744165
          },
          {
            "datetime": "2026-12-16T13:15:00+08:00",
            "close": 2015.0,
            "volume": 664323
          },
          {
            "datetime": "2026-12-16T13:20:00+08:00",
            "close": 2015.0,
            "volume": 925134
          },
          {
            "datetime": "2026-12-16T13:25:00+08:00",
            "close": 2015.0,
            "volume": 43371
          },
          {
            "datetime": "2026-12-16T13:30:00+08:00",
            "close": 2020.0,
            "volume": 0
          }
        ],
        "source_url": "https://finance.yahoo.com/quote/2330.TW",
        "retrieved_at": "2026-12-16T17:38:33+08:00"
      }
    },
    "institutional_trading": {
      "as_of": "20261216",
      "title": "115年12月16日 三大法人買賣超日報",
      "stock_code": "2330",
      "stock_name": "台積電",
      "unit": "shares",
      "foreign_investors": {
        "buy": 18055226,
        "sell": 21284887,
        "net": -3229661
      },
      "investment_trust": {
        "buy": 1158507,
        "sell": 670395,
        "net": 488112
      },
      "dealers": {
        "net": 2623353
      },
      "total_net": -118196,
      "source_id": "SRC_TWSE_T86",
      "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261216&selectType=ALLBUT0999&response=json",
      "retrieved_at": "2026-12-16T17:38:34+08:00"
    },
    "institutional_trading_history": [
      {
        "as_of": "20261216",
        "title": "115年12月16日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 18055226,
          "sell": 21284887,
          "net": -3229661
        },
        "investment_trust": {
          "buy": 1158507,
          "sell": 670395,
          "net": 488112
        },
        "dealers": {
          "net": 2623353
        },
        "total_net": -118196,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261216&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:34+08:00"
      },
      {
        "as_of": "20261215",
        "title": "115年12月15日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 15367676,
          "sell": 24869489,
          "net": -9501813
        },
        "investment_trust": {
          "buy": 224126,
          "sell": 1335000,
          "net": -1110874
        },
        "dealers": {
          "net": 1754578
        },
        "total_net": -8858109,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261215&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:35+08:00"
      },
      {
        "as_of": "20261214",
        "title": "115年12月14日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 19720490,
          "sell": 17534455,
          "net": 2186035
        },
        "investment_trust": {
          "buy": 191000,
          "sell": 423800,
          "net": -232800
        },
        "dealers": {
          "net": 1334540
        },
        "total_net": 3287775,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261214&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:36+08:00"
      },
      {
        "as_of": "20261211",
        "title": "115年12月11日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 16138764,
          "sell": 23249917,
          "net": -7111153
        },
        "investment_trust": {
          "buy": 580979,
          "sell": 511001,
          "net": 69978
        },
        "dealers": {
          "net": -250455
        },
        "total_net": -7291630,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261211&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:40+08:00"
      },
      {
        "as_of": "20261210",
        "title": "115年12月10日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 17114420,
          "sell": 22081104,
          "net": -4966684
        },
        "investment_trust": {
          "buy": 514369,
          "sell": 905484,
          "net": -391115
        },
        "dealers": {
          "net": 245063
        },
        "total_net": -5112736,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261210&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:42+08:00"
      },
      {
        "as_of": "20261209",
        "title": "115年12月09日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 21169208,
          "sell": 24961891,
          "net": -3792683
        },
        "investment_trust": {
          "buy": 385149,
          "sell": 234000,
          "net": 151149
        },
        "dealers": {
          "net": 110371
        },
        "total_net": -3531163,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261209&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:42+08:00"
      },
      {
        "as_of": "20261208",
        "title": "115年12月08日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 21281510,
          "sell": 32607507,
          "net": -11325997
        },
        "investment_trust": {
          "buy": 138438,
          "sell": 322859,
          "net": -184421
        },
        "dealers": {
          "net": 911035
        },
        "total_net": -10599383,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261208&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:44+08:00"
      },
      {
        "as_of": "20261207",
        "title": "115年12月07日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 16571380,
          "sell": 20543525,
          "net": -3972145
        },
        "investment_trust": {
          "buy": 243302,
          "sell": 3287474,
          "net": -3044172
        },
        "dealers": {
          "net": 910810
        },
        "total_net": -6105507,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261207&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:47+08:00"
      },
      {
        "as_of": "20261204",
        "title": "115年12月04日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 13966643,
          "sell": 20814660,
          "net": -6848017
        },
        "investment_trust": {
          "buy": 61411,
          "sell": 398048,
          "net": -336637
        },
        "dealers": {
          "net": -634277
        },
        "total_net": -7818931,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261204&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:51+08:00"
      },
      {
        "as_of": "20261203",
        "title": "115年12月03日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 16297950,
          "sell": 16953777,
          "net": -655827
        },
        "investment_trust": {
          "buy": 358000,
          "sell": 802234,
          "net": -444234
        },
        "dealers": {
          "net": 58750
        },
        "total_net": -1041311,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261203&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:53+08:00"
      },
      {
        "as_of": "20261202",
        "title": "115年12月02日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 20464759,
          "sell": 14292333,
          "net": 6172426
        },
        "investment_trust": {
          "buy": 164613,
          "sell": 512408,
          "net": -347795
        },
        "dealers": {
          "net": -402291
        },
        "total_net": 5422340,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261202&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:54+08:00"
      },
      {
        "as_of": "20261201",
        "title": "115年12月01日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 25605879,
          "sell": 26755254,
          "net": -1149375
        },
        "investment_trust": {
          "buy": 582759,
          "sell": 1073546,
          "net": -490787
        },
        "dealers": {
          "net": 186658
        },
        "total_net": -1453504,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261201&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:56+08:00"
      },
      {
        "as_of": "20261130",
        "title": "115年11月30日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 54092583,
          "sell": 50428800,
          "net": 3663783
        },
        "investment_trust": {
          "buy": 1749067,
          "sell": 456394,
          "net": 1292673
        },
        "dealers": {
          "net": 145275
        },
        "total_net": 5101731,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261130&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:38:57+08:00"
      },
      {
        "as_of": "20261127",
        "title": "115年11月27日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 20686833,
          "sell": 29397392,
          "net": -8710559
        },
        "investment_trust": {
          "buy": 1115061,
          "sell": 203010,
          "net": 912051
        },
        "dealers": {
          "net": 592423
        },
        "total_net": -7206085,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261127&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:39:01+08:00"
      },
      {
        "as_of": "20261126",
        "title": "115年11月26日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 12843825,
          "sell": 30978054,
          "net": -18134229
        },
        "investment_trust": {
          "buy": 1363000,
          "sell": 186685,
          "net": 1176315
        },
        "dealers": {
          "net": 1461291
        },
        "total_net": -15496623,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261126&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:39:03+08:00"
      },
      {
        "as_of": "20261125",
        "title": "115年11月25日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 25236046,
          "sell": 52207697,
          "net": -26971651
        },
        "investment_trust": {
          "buy": 4904392,
          "sell": 112992,
          "net": 4791400
        },
        "dealers": {
          "net": -438896
        },
        "total_net": -22619147,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261125&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:39:06+08:00"
      },
      {
        "as_of": "20261124",
        "title": "115年11月24日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 4970501,
          "sell": 9068889,
          "net": -4098388
        },
        "investment_trust": {
          "buy": 1039000,
          "sell": 121168,
          "net": 917832
        },
        "dealers": {
          "net": 388468
        },
        "total_net": -2792088,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261124&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:39:08+08:00"
      },
      {
        "as_of": "20261123",
        "title": "115年11月23日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 30131257,
          "sell": 41170465,
          "net": -11039208
        },
        "investment_trust": {
          "buy": 1419683,
          "sell": 125430,
          "net": 1294253
        },
        "dealers": {
          "net": 2665402
        },
        "total_net": -7079553,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261123&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:39:10+08:00"
      },
      {
        "as_of": "20261120",
        "title": "115年11月20日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 31075627,
          "sell": 42938139,
          "net": -11862512
        },
        "investment_trust": {
          "buy": 1051645,
          "sell": 4900000,
          "net": -3848355
        },
        "dealers": {
          "net": 4809638
        },
        "total_net": -10901229,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261120&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:39:14+08:00"
      },
      {
        "as_of": "20261119",
        "title": "115年11月19日 三大法人買賣超日報",
        "stock_code": "2330",
        "stock_name": "台積電",
        "unit": "shares",
        "foreign_investors": {
          "buy": 28116375,
          "sell": 36751136,
          "net": -8634761
        },
        "investment_trust": {
          "buy": 1613201,
          "sell": 34000,
          "net": 1579201
        },
        "dealers": {
          "net": 4551661
        },
        "total_net": -2503899,
        "source_id": "SRC_TWSE_T86",
        "source_url": "https://www.twse.com.tw/rwd/zh/fund/T86?date=20261119&selectType=ALLBUT0999&response=json",
        "retrieved_at": "2026-12-16T17:39:15+08:00"
      }
    ],
    "institutional_trading_summary": {
      "source_id": "SRC_TWSE_T86",
      "latest_date": "20261216",
      "trading_days": 20,
      "foreign_5d_net": -22623276,
      "foreign_20d_net": -129982419,
      "trust_5d_net": -1176699,
      "trust_20d_net": 2241774,
      "dealer_5d_net": 5707079,
      "dealer_20d_net": 21023397,
      "total_5d_net": -18092896,
      "total_20d_net": -106717248,
      "foreign_streak": {
        "direction": "sell",
        "days": 2
      },
      "retrieved_at": "2026-12-16T17:39:15+08:00"
    }
  },
  "financials": {
    "monthly_revenue": {
      "status": "latest_available",
      "latest_month": "2026-11",
      "revenue_twd_billion": 561.907,
      "mom_percent": -4.3,
      "yoy_percent": 63.5,
      "ytd_months": "2026-01 to 2026-04",
      "ytd_revenue_twd_billion": 1544.829,
      "ytd_yoy_percent": 29.9,
      "monthly_series_twd_billion": [
        {
          "month": "2024-12",
          "revenue": 278.163,
          "revenue_twd_million": 278163,
          "yoy_percent": 57.8,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 0.8
        },
        {
          "month": "2025-01",
          "revenue": 293.288,
          "revenue_twd_million": 293288,
          "yoy_percent": 35.9,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 5.4
        },
        {
          "month": "2025-02",
          "revenue": 260.009,
          "revenue_twd_million": 260009,
          "yoy_percent": 43.1,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -11.3
        },
        {
          "month": "2025-03",
          "revenue": 285.957,
          "revenue_twd_million": 285957,
          "yoy_percent": 46.5,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 10.0
        },
        {
          "month": "2025-04",
          "revenue": 349.567,
          "revenue_twd_million": 349567,
          "yoy_percent": 48.1,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 22.2
        },
        {
          "month": "2025-05",
          "revenue": 320.516,
          "revenue_twd_million": 320516,
          "yoy_percent": 39.6,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -8.3
        },
        {
          "month": "2025-06",
          "revenue": 263.709,
          "revenue_twd_million": 263709,
          "yoy_percent": 26.9,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -17.7
        },
        {
          "month": "2025-07",
          "revenue": 323.166,
          "revenue_twd_million": 323166,
          "yoy_percent": 25.8,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 22.5
        },
        {
          "month": "2025-08",
          "revenue": 335.772,
          "revenue_twd_million": 335772,
          "yoy_percent": 33.8,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 3.9
        },
        {
          "month": "2025-09",
          "revenue": 330.98,
          "revenue_twd_million": 330980,
          "yoy_percent": 31.4,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -1.4
        },
        {
          "month": "2025-10",
          "revenue": 367.473,
          "revenue_twd_million": 367473,
          "yoy_percent": 16.9,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 11.0
        },
        {
          "month": "2025-11",
          "revenue": 343.614,
          "revenue_twd_million": 343614,
          "yoy_percent": 24.5,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -6.5
        },
        {
          "month": "2025-12",
          "revenue": 335.003,
          "revenue_twd_million": 335003,
          "yoy_percent": 20.4,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -2.5
        },
        {
          "month": "2026-01",
          "revenue": 401.255,
          "revenue_twd_million": 401255,
          "yoy_percent": 36.8,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 19.8
        },
        {
          "month": "2026-02",
          "revenue": 317.657,
          "revenue_twd_million": 317657,
          "yoy_percent": 22.2,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -20.8
        },
        {
          "month": "2026-03",
          "revenue": 415.191,
          "revenue_twd_million": 415191,
          "yoy_percent": 45.2,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 30.7
        },
        {
          "month": "2026-04",
          "revenue": 410.726,
          "revenue_twd_million": 410726,
          "yoy_percent": 17.5,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -1.1
        },
        {
          "month": "2026-05",
          "revenue": 416.975,
          "revenue_twd_million": 416975,
          "yoy_percent": 30.1,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 1.5
        },
        {
          "month": "2026-06",
          "revenue": 442.68,
          "revenue_twd_million": 442680,
          "yoy_percent": 67.9,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 6.2
        },
        {
          "month": "2026-07",
          "revenue": 467.58,
          "revenue_twd_million": 467580,
          "yoy_percent": 44.7,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 5.6
        },
        {
          "month": "2026-08",
          "revenue": 514.806,
          "revenue_twd_million": 514806,
          "yoy_percent": 53.3,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 10.1
        },
        {
          "month": "2026-09",
          "revenue": 511.857,
          "revenue_twd_million": 511857,
          "yoy_percent": 54.6,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -0.6
        },
        {
          "month": "2026-10",
          "revenue": 586.89,
          "revenue_twd_million": 586890,
          "yoy_percent": 59.7,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": 14.7
        },
        {
          "month": "2026-11",
          "revenue": 561.907,
          "revenue_twd_million": 561907,
          "yoy_percent": 63.5,
          "source_id": "SRC_TSMC_MONTHLY_REVENUE",
          "mom_percent": -4.3
        }
      ],
      "source_ids": [
        "SRC_TSMC_MONTHLY_2026",
        "SRC_TSMC_APRIL_REVENUE",
        "SRC_TSMC_MONTHLY_REVENUE"
      ],
      "history_months": 24,
      "retrieved_at": "2026-12-13T17:19:28+08:00"
    },
    "quarterly_results": {
      "status": "latest_available",
      "quarter": "1Q26",
      "release_date": "2026-04-16",
      "revenue_twd_billion": 1134.1,
      "revenue_yoy_percent": 35.1,
      "revenue_qoq_percent": 8.4,
      "revenue_usd_billion": 35.9,
      "net_income_twd_billion": 572.48,
      "net_income_yoy_percent": 58.3,
      "eps_twd": 22.08,
      "gross_margin_percent": 66.2,
      "operating_margin_percent": 58.1,
      "net_margin_percent": 50.5,
      "capex_usd_billion": 11.1,
      "free_cash_flow_twd_billion": 348.21,
      "net_cash_reserves_twd_billion": 2326.34,
      "source_ids": [
        "SRC_TSMC_Q1_EARNINGS",
        "SRC_TSMC_Q1_MANAGEMENT_REPORT"
      ]
    },
    "business_mix": {
      "quarter": "1Q26",
      "technology_revenue_percent": [
        {
          "name": "3nm",
          "value": 25
        },
        {
          "name": "5nm",
          "value": 36
        },
        {
          "name": "7nm",
          "value": 13
        },
        {
          "name": "16/20nm",
          "value": 7
        },
        {
          "name": "28nm",
          "value": 7
        },
        {
          "name": "Other",
          "value": 12
        }
      ],
      "advanced_7nm_and_below_percent": 74,
      "platform_revenue_percent": [
        {
          "name": "HPC",
          "value": 61
        },
        {
          "name": "Smartphone",
          "value": 26
        },
        {
          "name": "IoT",
          "value": 6
        },
        {
          "name": "Automotive",
          "value": 4
        },
        {
          "name": "Other",
          "value": 3
        }
      ],
      "geography_revenue_percent": [
        {
          "name": "North America",
          "value": 76
        },
        {
          "name": "Asia Pacific",
          "value": 9
        },
        {
          "name": "China",
          "value": 7
        },
        {
          "name": "Japan",
          "value": 4
        },
        {
          "name": "EMEA",
          "value": 4
        }
      ],
      "source_id": "SRC_TSMC_Q1_MANAGEMENT_REPORT"
    },
    "guidance": {
      "quarter": "2Q26",
      "revenue_usd_billion_low": 39.0,
      "revenue_usd_billion_high": 40.2,
      "gross_margin_percent_low": 65.5,
      "gross_margin_percent_high": 67.5,
      "operating_margin_percent_low": 56.5,
      "operating_margin_percent_high": 58.5,
      "exchange_rate_assumption_usd_twd": 31.7,
      "source_id": "SRC_TSMC_Q1_EARNINGS_WITH_GUIDANCE"
    }
  },
  "technology_and_capacity": {
    "advanced_process": [
      {
        "topic": "2nm / N2",
        "status": "量產爬坡與客戶導入",
        "evidence": "AMD 宣布第 6 代 EPYC Venice 已於台灣採用台積電 2nm 進入量產爬坡，並規劃未來導入 TSMC Arizona。",
        "impact": "確認高階 HPC 客戶對 2nm 的需求與設計導入，對 2026-2028 先進節點稼動率偏正向。",
        "source_id": "SRC_AMD_VENICE_2NM"
      },
      {
        "topic": "A16 / 2nm capacity",
        "status": "產能快速擴充",
        "evidence": "公開新聞引述台積電技術論壇資料：2nm 與 A16 產能 2026-2028 CAGR 約 70%，A16 仍朝 2026 下半年生產路線推進。",
        "impact": "支撐 AI/HPC 與高階行動晶片長期成長，但初期折舊與良率曲線仍需觀察。",
        "source_ids": [
          "SRC_REUTERS_TECH_SYMPOSIUM",
          "SRC_FOCUS_TAIWAN_TECH_SYMPOSIUM"
        ]
      },
      {
        "topic": "A13 / A12 / N2U",
        "status": "2028-2029 路線延展",
        "evidence": "台積電北美技術論壇揭示 A13、A12、N2U 等節點與平台擴充。",
        "impact": "增加先進製程 roadmap 可見度，對長期技術溢價有支撐。",
        "source_id": "SRC_TSMC_A13_SYMPOSIUM"
      }
    ],
    "cowos_and_packaging": [
      {
        "topic": "CoWoS 5.5-reticle",
        "status": "良率超過 98%",
        "evidence": "Focus Taiwan 報導台積電在 2026 台灣技術論壇說明 5.5 倍光罩尺寸 CoWoS 良率超過 98%。",
        "impact": "AI 加速器封裝瓶頸改善，利於 Nvidia、AMD、ASIC 客戶出貨彈性。",
        "source_id": "SRC_FOCUS_TAIWAN_TECH_SYMPOSIUM"
      },
      {
        "topic": "CoWoS / SoIC capacity",
        "status": "高成長擴產",
        "evidence": "公開資料顯示 CoWoS 產能 2022-2027 CAGR 超過 80%，CoWoS/SoIC 先進封裝仍是 AI 需求核心瓶頸。",
        "impact": "先進封裝成為估值關鍵變數；若供給開出順利，AI revenue visibility 提升。",
        "source_ids": [
          "SRC_REUTERS_TECH_SYMPOSIUM",
          "SRC_TSMC_A13_SYMPOSIUM"
        ]
      },
      {
        "topic": "CoWoS 14-reticle roadmap",
        "status": "2028 量產規劃",
        "evidence": "台積電官方表示 14 倍光罩尺寸 CoWoS 預計 2028 生產，支援約 10 個大型運算晶粒與 20 個 HBM stacks。",
        "impact": "對下一代 AI 系統級封裝有長線正向意義。",
        "source_id": "SRC_TSMC_A13_SYMPOSIUM"
      }
    ],
    "overseas_fabs": [
      {
        "region": "Arizona",
        "status": "持續擴建與資本注入",
        "evidence": "董事會核准不超過 US$20bn 對 TSMC Arizona 增資；公開資料顯示第一座 fab 已生產，第二座 fab 計畫 2026 下半年機台移入，第三座建設中，第四座與先進封裝設施計畫啟動。",
        "impact": "客戶供應安全與地緣去風險加分，但成本、水、勞動力與政策執行風險提高。",
        "source_ids": [
          "SRC_TSMC_BOARD_20260512",
          "SRC_REUTERS_TECH_SYMPOSIUM"
        ]
      },
      {
        "region": "Japan",
        "status": "第一廠量產，第二廠規劃升級",
        "evidence": "公開新聞引述台積電資料：日本第一廠量產 22/28nm，第二廠規劃因需求強而升級至 3nm。",
        "impact": "強化日本汽車與高階客戶供應鏈，但補助、人才與量產節奏需追蹤。",
        "source_id": "SRC_REUTERS_TECH_SYMPOSIUM"
      },
      {
        "region": "Germany",
        "status": "建設中",
        "evidence": "公開新聞引述台積電資料：德國廠按計畫施工，目標提供 28/22nm，之後導入 16/12nm。",
        "impact": "歐洲特殊製程與車用供應鏈布局正向，短期對先進製程貢獻有限。",
        "source_id": "SRC_REUTERS_TECH_SYMPOSIUM"
      }
    ]
  },
  "events": [
    {
      "id": "EVT_20260526_INTRADAY",
      "date": "2026-05-26",
      "category": "公開股價資訊",
      "title": "台積電 5/26 盤中回落至 2290 元",
      "summary": "PChome 股價頁顯示 5/26 盤中價格 2290 元，較前收 2310 元下跌 20 元或 0.87%；5/25 TWSE 官方收盤則為 2310 元。",
      "sentiment": "bearish",
      "importance": "medium",
      "dashboard_tag": "短線消化",
      "analyst_take": "短線漲多後整理，若 5 月營收或 Nvidia/AMD 需求訊號延續，回檔仍偏健康；若跌破 5/20-5/21 區間，需留意估值修正。",
      "source_ids": [
        "SRC_PCHOME_2330",
        "SRC_TWSE_2330_PDF"
      ]
    },
    {
      "id": "SHEET_MOPS_4d9bc93c77",
      "date": "2026-05-25",
      "category": "MOPS 重大訊息",
      "title": "本公司限制員工權利新股收回註銷完成實收資本額變更登記事宜",
      "summary": "本公司限制員工權利新股收回註銷完成實收資本額變更登記事宜",
      "sentiment": "neutral",
      "importance": "medium",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_a5af9bbd52",
      "date": "2026-05-25",
      "category": "MOPS 重大訊息",
      "title": "本公司受邀參加機構投資人說明會",
      "summary": "本公司受邀參加機構投資人說明會",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "EVT_20260525_HUAWEI",
      "date": "2026-05-25",
      "category": "市場風險",
      "title": "華為宣稱以 LogicFolding 縮小與台積電差距",
      "summary": "公開新聞報導華為提出新晶片設計路徑，目標 2031 年達到等效 1.4nm 密度，以繞開先進設備限制。",
      "sentiment": "bearish",
      "importance": "medium",
      "dashboard_tag": "競爭/地緣",
      "analyst_take": "短期不改變台積電先進製程優勢，但會提高中國自主化與出口管制議題對估值的雜訊。",
      "source_id": "SRC_TAIPEI_TIMES_HUAWEI"
    },
    {
      "id": "EVT_20260521_AMD_VENICE",
      "date": "2026-05-21",
      "category": "先進製程",
      "title": "AMD Venice 於台灣採用台積電 2nm 進入量產爬坡",
      "summary": "AMD 宣布下一代 EPYC Venice 已在台灣採用台積電 2nm 製程進入量產爬坡，並規劃未來於 TSMC Arizona 量產。",
      "sentiment": "bullish",
      "importance": "high",
      "dashboard_tag": "2nm 客戶驗證",
      "analyst_take": "這是 2nm 商業化的重要需求驗證，對 2026-2028 先進節點產能利用率與 ASP 有支撐。",
      "source_id": "SRC_AMD_VENICE_2NM"
    },
    {
      "id": "EVT_20260521_TRADE_SECRET",
      "date": "2026-05-21",
      "category": "市場風險",
      "title": "Tokyo Electron Taiwan 不上訴台積電營業秘密案",
      "summary": "Reuters/Taipei Times 報導 Tokyo Electron Taiwan 表示尊重司法程序，將不對涉及台積電敏感技術的營業秘密案上訴。",
      "sentiment": "mixed",
      "importance": "medium",
      "dashboard_tag": "IP 風險",
      "analyst_take": "判決強化 IP 保護訊號，但也提醒先進製程人才流動與供應鏈接觸面帶來長期控管成本。",
      "source_id": "SRC_TAIPEI_TIMES_TEL"
    },
    {
      "id": "SHEET_MOPS_402e073d22",
      "date": "2026-05-20",
      "category": "MOPS 重大訊息",
      "title": "本公司受邀參加機構投資人說明會",
      "summary": "本公司受邀參加機構投資人說明會",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_0a0c300cf6",
      "date": "2026-05-18",
      "category": "MOPS 重大訊息",
      "title": "本公司公告處分世界先進積體電路股份有限公司股票 (補充115/05/15公告)",
      "summary": "本公司公告處分世界先進積體電路股份有限公司股票 (補充115/05/15公告)",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_cb20e436fe",
      "date": "2026-05-15",
      "category": "MOPS 重大訊息",
      "title": "台積公司擬出售8.1%世界先進公司股權",
      "summary": "台積公司擬出售8.1%世界先進公司股權",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_476e2a5475",
      "date": "2026-05-15",
      "category": "MOPS 重大訊息",
      "title": "本公司公告處分世界先進積體電路股份有限公司股票",
      "summary": "本公司公告處分世界先進積體電路股份有限公司股票",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "EVT_20260515_VIS",
      "date": "2026-05-15",
      "category": "重要新聞",
      "title": "台積電擬出售世界先進 8.1% 股權",
      "summary": "台積電宣布擬透過鉅額交易出售最多 1.52 億股世界先進普通股，持股預期由約 27.1% 降至約 19%。",
      "sentiment": "neutral",
      "importance": "medium",
      "dashboard_tag": "聚焦核心",
      "analyst_take": "非核心資產配置調整；公司表示不影響與 VIS 的中介層外包與 GaN 技術授權等策略關係。",
      "source_id": "SRC_TSMC_VIS_SALE"
    },
    {
      "id": "EVT_20260514_TECH_SYMPOSIUM",
      "date": "2026-05-14",
      "category": "先進製程 / CoWoS",
      "title": "台積電技術論壇釋出 2nm、A16 與 CoWoS 擴產訊號",
      "summary": "公開新聞引述台積電技術論壇資料：全球半導體市場 2030 年可望超過 US$1.5tn，2nm/A16 產能 2026-2028 CAGR 約 70%，CoWoS 產能 2022-2027 CAGR 超過 80%。",
      "sentiment": "bullish",
      "importance": "high",
      "dashboard_tag": "AI 長多",
      "analyst_take": "先進製程與先進封裝同步擴產，台積電仍是 AI capex 週期核心供應商。",
      "source_ids": [
        "SRC_REUTERS_TECH_SYMPOSIUM",
        "SRC_FOCUS_TAIWAN_TECH_SYMPOSIUM"
      ]
    },
    {
      "id": "SHEET_MOPS_65be333415",
      "date": "2026-05-13",
      "category": "MOPS 重大訊息",
      "title": "公告本公司115年度第2期無擔保普通公司債(綠色債券) 主要發行條件",
      "summary": "公告本公司115年度第2期無擔保普通公司債(綠色債券) 主要發行條件",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_2943378d03",
      "date": "2026-05-12",
      "category": "MOPS 重大訊息",
      "title": "台積公司董事會決議",
      "summary": "台積公司董事會決議",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_204927c784",
      "date": "2026-05-12",
      "category": "MOPS 重大訊息",
      "title": "本公司民國115年度第一季合併財務報告業經 董事會決議通過",
      "summary": "本公司民國115年度第一季合併財務報告業經 董事會決議通過",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_909a33bdd7",
      "date": "2026-05-12",
      "category": "MOPS 重大訊息",
      "title": "本公司董事會決議股利分派",
      "summary": "本公司董事會決議股利分派",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_b30430790c",
      "date": "2026-05-12",
      "category": "MOPS 重大訊息",
      "title": "本公司訂定民國115年第一季之現金股利除息交易日",
      "summary": "本公司訂定民國115年第一季之現金股利除息交易日",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_a395d0e879",
      "date": "2026-05-12",
      "category": "MOPS 重大訊息",
      "title": "本公司董事會核准機器設備、不動產及資本化租賃資產資本預算案",
      "summary": "本公司董事會核准機器設備、不動產及資本化租賃資產資本預算案",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_7a7bcf5856",
      "date": "2026-05-12",
      "category": "MOPS 重大訊息",
      "title": "本公司董事會核准增資子公司TSMC Arizona",
      "summary": "本公司董事會核准增資子公司TSMC Arizona",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_0110216a96",
      "date": "2026-05-12",
      "category": "MOPS 重大訊息",
      "title": "本公司代子公司TSMC Arizona Corporation公告 董事會決議增資",
      "summary": "本公司代子公司TSMC Arizona Corporation公告 董事會決議增資",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_037c92563e",
      "date": "2026-05-12",
      "category": "MOPS 重大訊息",
      "title": "公告本公司董事會決議辦理限制員工權利新股收回註銷 減資事宜",
      "summary": "公告本公司董事會決議辦理限制員工權利新股收回註銷 減資事宜",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "EVT_20260512_BOARD",
      "date": "2026-05-12",
      "category": "海外設廠 / 資本支出",
      "title": "董事會核准 US$31.284bn 資本預算與不超過 US$20bn Arizona 增資",
      "summary": "台積電董事會核准 1Q26 財報、每股 NT$7 現金股利、約 US$31.284bn 資本預算，以及不超過 US$20bn 對 TSMC Arizona 增資。",
      "sentiment": "mixed",
      "importance": "high",
      "dashboard_tag": "擴產與成本",
      "analyst_take": "需求能見度強，但資本密集度、折舊、海外成本與執行風險將主導毛利率討論。",
      "source_id": "SRC_TSMC_BOARD_20260512"
    },
    {
      "id": "SHEET_MOPS_38f0af5b54",
      "date": "2026-05-08",
      "category": "MOPS 重大訊息",
      "title": "台積公司2026年4月營收報告",
      "summary": "台積公司2026年4月營收報告",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_0881d27580",
      "date": "2026-05-08",
      "category": "MOPS 重大訊息",
      "title": "Sony與台積公司初步達成下一世代 影像感測器策略合作協議",
      "summary": "Sony與台積公司初步達成下一世代 影像感測器策略合作協議",
      "sentiment": "neutral",
      "importance": "medium",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "EVT_20260508_REVENUE",
      "date": "2026-05-08",
      "category": "月營收公告",
      "title": "4 月營收 NT$410.73bn，年增 17.5%",
      "summary": "4 月合併營收約 NT$410.73bn，月減 1.1%、年增 17.5%；1-4 月累計營收 NT$1,544.83bn，年增 29.9%。",
      "sentiment": "bullish",
      "importance": "high",
      "dashboard_tag": "營收動能",
      "analyst_take": "年增仍強，月減幅度小；下一個催化點是 6/10 公布的 5 月營收。",
      "source_ids": [
        "SRC_TSMC_APRIL_REVENUE",
        "SRC_TSMC_MONTHLY_2026"
      ]
    },
    {
      "id": "SHEET_MOPS_0aec743869",
      "date": "2026-05-06",
      "category": "MOPS 重大訊息",
      "title": "本公司代子公司Emerging Fund, L.P.公告處分有價證券",
      "summary": "本公司代子公司Emerging Fund, L.P.公告處分有價證券",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_b3a0a43e54",
      "date": "2026-04-29",
      "category": "MOPS 重大訊息",
      "title": "本公司代子公司TSMC Partners Ltd.公告處分Arm Holdings plc股票",
      "summary": "本公司代子公司TSMC Partners Ltd.公告處分Arm Holdings plc股票",
      "sentiment": "neutral",
      "importance": "high",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "SHEET_MOPS_fb59d36e6b",
      "date": "2026-04-23",
      "category": "MOPS 重大訊息",
      "title": "本公司將舉辦『TSMC 2026 Investor Day』",
      "summary": "本公司將舉辦『TSMC 2026 Investor Day』",
      "sentiment": "neutral",
      "importance": "medium",
      "dashboard_tag": "MOPS",
      "analyst_take": "MOPS 重大訊息人工登錄，自動同步到 dashboard。",
      "source_ids": [
        "SRC_SHEET_a40af467b8"
      ]
    },
    {
      "id": "EVT_20260416_Q1",
      "date": "2026-04-16",
      "category": "財報 / 法說會",
      "title": "1Q26 EPS NT$22.08，毛利率 66.2%",
      "summary": "1Q26 營收 NT$1,134.10bn、淨利 NT$572.48bn、EPS NT$22.08，毛利率 66.2%、營益率 58.1%、淨利率 50.5%。",
      "sentiment": "bullish",
      "importance": "high",
      "dashboard_tag": "獲利品質",
      "analyst_take": "高毛利率與 HPC 比重支撐獲利品質；但後續要看 N2 ramp、海外廠折舊與匯率對毛利率的抵銷。",
      "source_ids": [
        "SRC_TSMC_Q1_EARNINGS",
        "SRC_TSMC_Q1_CALL",
        "SRC_TSMC_Q1_EARNINGS_WITH_GUIDANCE"
      ]
    }
  ],
  "bullish_points": [
    {
      "title": "AI/HPC 結構性需求",
      "detail": "1Q26 HPC 佔營收 61%，Q2 營收指引 US$39.0-40.2bn，顯示領先製程需求仍強。",
      "source_ids": [
        "SRC_TSMC_Q1_MANAGEMENT_REPORT",
        "SRC_TSMC_Q1_EARNINGS_WITH_GUIDANCE"
      ]
    },
    {
      "title": "先進製程收入占比高",
      "detail": "3nm、5nm、7nm 分別佔 25%、36%、13%，7nm 以下合計 74%。",
      "source_id": "SRC_TSMC_Q1_MANAGEMENT_REPORT"
    },
    {
      "title": "CoWoS 良率與產能路線提升",
      "detail": "5.5 倍光罩尺寸 CoWoS 良率超過 98%，CoWoS 產能 2022-2027 CAGR 超過 80%。",
      "source_ids": [
        "SRC_FOCUS_TAIWAN_TECH_SYMPOSIUM",
        "SRC_REUTERS_TECH_SYMPOSIUM"
      ]
    },
    {
      "title": "2nm 客戶導入開始具體化",
      "detail": "AMD Venice 成為公開可驗證的 2nm HPC 量產爬坡案例。",
      "source_id": "SRC_AMD_VENICE_2NM"
    },
    {
      "title": "資本預算反映長單能見度",
      "detail": "董事會核准約 US$31.284bn 資本預算，主要用於先進製程產能與廠房建設。",
      "source_id": "SRC_TSMC_BOARD_20260512"
    }
  ],
  "bearish_points": [
    {
      "title": "估值與漲多風險",
      "detail": "5/25 收盤 2310 元接近一年高點 2345 元，本益比約 31.06 倍；5/26 盤中拉回。",
      "source_ids": [
        "SRC_TWSE_2330_PDF",
        "SRC_PCHOME_2330"
      ]
    },
    {
      "title": "海外擴產成本與執行風險",
      "detail": "Arizona 擴建雖利於供應安全，但公開新聞提及水、勞動力與簽證等挑戰；資本密集度提高也可能壓抑自由現金流與毛利率。",
      "source_ids": [
        "SRC_TSMC_BOARD_20260512",
        "SRC_TOMSHARDWARE_ARIZONA"
      ]
    },
    {
      "title": "地緣與出口管制變數",
      "detail": "華為宣稱自研路線縮小差距，短期技術威脅有限，但中國自主化與美中管制會持續牽動市場情緒。",
      "source_id": "SRC_TAIPEI_TIMES_HUAWEI"
    },
    {
      "title": "客戶集中與 AI capex 週期",
      "detail": "1Q26 北美客戶佔 76%，若雲端 AI 投資節奏放緩，營收與估值都會放大波動。",
      "source_id": "SRC_TSMC_Q1_MANAGEMENT_REPORT"
    },
    {
      "title": "IP / 人才流動風險",
      "detail": "Tokyo Electron Taiwan 營業秘密案凸顯先進節點 know-how 的保護成本與供應鏈治理壓力。",
      "source_id": "SRC_TAIPEI_TIMES_TEL"
    }
  ],
  "risk_register": [
    {
      "risk": "海外廠成本與建廠進度",
      "level": "high",
      "probability": 4,
      "impact": 5,
      "watch": "Arizona 第二廠機台移入、先進封裝廠啟動、用水/勞動力/簽證新聞",
      "mitigation_read": "客戶供應安全需求可支撐價格，但需用毛利率指引驗證。"
    },
    {
      "risk": "AI 需求與客戶集中",
      "level": "high",
      "probability": 3,
      "impact": 5,
      "watch": "Nvidia/AMD/ASIC 訂單、雲端 capex、CoWoS 排程",
      "mitigation_read": "HPC 佔比與先進製程稼動率仍強，但市場對放緩高度敏感。"
    },
    {
      "risk": "地緣政治與出口管制",
      "level": "high",
      "probability": 4,
      "impact": 4,
      "watch": "美中半導體管制、華為/中國自主晶片、台美投資與關稅談判",
      "mitigation_read": "海外布局降低部分供應安全疑慮，但不消除政策風險。"
    },
    {
      "risk": "先進封裝瓶頸",
      "level": "medium-high",
      "probability": 3,
      "impact": 4,
      "watch": "CoWoS 產能、HBM 供應、ABF/基板供應鏈",
      "mitigation_read": "CoWoS 良率與產能 CAGR 指標偏正向。"
    },
    {
      "risk": "毛利率與匯率",
      "level": "medium",
      "probability": 3,
      "impact": 4,
      "watch": "USD/TWD、N2 ramp 折舊、海外廠成本稀釋",
      "mitigation_read": "1Q26 毛利率受成本改善、稼動率與匯率支撐，後續需看 Q2 指引落點。"
    },
    {
      "risk": "IP 與人才流動",
      "level": "medium",
      "probability": 3,
      "impact": 3,
      "watch": "營業秘密訴訟、競業案件、供應鏈保密制度",
      "mitigation_read": "司法判決有嚇阻效果，但治理成本增加。"
    }
  ],
  "watchlist": [
    {
      "date": "2026-06-10",
      "item": "TSMC Monthly Sales - May 2026",
      "why_it_matters": "確認 AI/HPC 與先進製程需求是否延續，並檢查月營收動能。",
      "expected_source_id": "SRC_TSMC_FINANCIAL_CALENDAR"
    },
    {
      "date": "2026-07-16",
      "item": "推估 2Q26 法說會窗口",
      "why_it_matters": "追問 CoWoS 產能、N2/A16 ramp、海外廠毛利率稀釋與全年 capex。",
      "expected_source_id": "SRC_TSMC_Q1_CALL"
    },
    {
      "date": "rolling",
      "item": "CoWoS / HBM / ABF 供應鏈",
      "why_it_matters": "先進封裝仍是 AI 出貨瓶頸，需追蹤供需缺口與客戶分配。",
      "expected_source_id": "SRC_REUTERS_TECH_SYMPOSIUM"
    },
    {
      "date": "rolling",
      "item": "2nm / A16 量產進度",
      "why_it_matters": "先進製程是中長期 ASP 與市占核心，需追蹤良率、客戶 tape-out 與量產節奏。",
      "expected_source_id": "SRC_TSMC_A13_SYMPOSIUM"
    },
    {
      "date": "rolling",
      "item": "Arizona 海外設廠成本與良率",
      "why_it_matters": "海外產能是供應安全加分項，但成本、良率與人力是毛利率風險。",
      "expected_source_id": "SRC_TSMC_BOARD_20260512"
    },
    {
      "date": "rolling",
      "item": "毛利率是否受海外廠稀釋",
      "why_it_matters": "海外 fab、N2 ramp、匯率與折舊會影響毛利率區間。",
      "expected_source_id": "SRC_TSMC_Q1_EARNINGS_WITH_GUIDANCE"
    },
    {
      "date": "rolling",
      "item": "AI/HPC 客戶需求：NVIDIA、AMD、Broadcom、ASIC",
      "why_it_matters": "AI capex 與主要客戶訂單變化會直接影響先進製程與 CoWoS 能見度。",
      "expected_source_id": "SRC_TSMC_Q1_MANAGEMENT_REPORT"
    },
    {
      "date": "rolling",
      "item": "台幣匯率對毛利率影響",
      "why_it_matters": "USD/TWD 假設會影響營收換算與毛利率，需要和法說會匯率假設比較。",
      "expected_source_id": "SRC_TSMC_Q1_EARNINGS_WITH_GUIDANCE"
    },
    {
      "date": "rolling",
      "item": "2330.TW 股價是否接近 52 週高低",
      "why_it_matters": "判斷股價位置、追高風險與技術面壓力。",
      "expected_source_id": "SRC_TWSE_2330_PDF"
    },
    {
      "date": "rolling",
      "item": "估值是否過熱：PE / forward PE / PB",
      "why_it_matters": "搭配獲利成長與 AI 需求，判斷估值是否已反映過多樂觀預期。",
      "expected_source_id": "SRC_TWSE_2330_PDF"
    },
    {
      "date": "rolling",
      "item": "外資買賣超與成交量異常",
      "why_it_matters": "量價與法人流向可作為短線情緒與籌碼風險提示。",
      "expected_source_id": "SRC_TWSE_2330_PDF"
    },
    {
      "date": "rolling",
      "item": "地緣政治與出口管制風險",
      "why_it_matters": "出口管制、兩岸風險與客戶供應鏈調整會影響市場風險溢價。",
      "expected_source_id": "SRC_TAIPEI_TIMES_HUAWEI"
    }
  ],
  "sources": [
    {
      "id": "SRC_TSMC_MONTHLY_2026",
      "name": "TSMC Investor Relations - 2026 Monthly Revenue",
      "type": "official",
      "url": "https://investor.tsmc.com/english/monthly-revenue/2026",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TSMC_APRIL_REVENUE",
      "name": "TSMC April 2026 Revenue Report",
      "type": "official",
      "url": "https://pr.tsmc.com/english/news/3305",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TSMC_Q1_EARNINGS",
      "name": "TSMC 1Q26 Earnings Release",
      "type": "official",
      "url": "https://investor.tsmc.com/english/encrypt/files/encrypt_file/qr/phase4_reports/2026-04/bd8eb0403902fdea59a2f5e390e48d010b50edc9/1Q26%20EarningsRelease_WoG.pdf",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TSMC_Q1_MANAGEMENT_REPORT",
      "name": "TSMC 1Q26 Management Report",
      "type": "official",
      "url": "https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-04/5508a9df8981f587c73dbfaf9f577f142e22bbb1/1Q26ManagementReport.pdf",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TSMC_Q1_EARNINGS_WITH_GUIDANCE",
      "name": "TSMC Reports First Quarter EPS of NT$22.08",
      "type": "official",
      "url": "https://pr.tsmc.com/system/files/newspdf/attachment/a73c303a98c9c7fa8f9aa651f149850e4eb5e4ad/1Q26%20%28E%29_with%20gudiance_final_wmn.pdf",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TSMC_Q1_CALL",
      "name": "TSMC First Quarter 2026 Earnings Conference",
      "type": "official",
      "url": "https://investor.tsmc.com/english/quarterly-results/teleconference",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TSMC_BOARD_20260512",
      "name": "TSMC Board of Directors Meeting Resolutions",
      "type": "official",
      "url": "https://pr.tsmc.com/english/news/3311",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TSMC_A13_SYMPOSIUM",
      "name": "TSMC Debuts A13 Technology at 2026 North America Technology Symposium",
      "type": "official",
      "url": "https://pr.tsmc.com/english/news/3302",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TSMC_VIS_SALE",
      "name": "TSMC to Sell 8.1% of Vanguard International Semiconductor",
      "type": "official",
      "url": "https://pr.tsmc.com/english/news/3314",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TSMC_FINANCIAL_CALENDAR",
      "name": "TSMC Financial Calendar",
      "type": "official",
      "url": "https://investor.tsmc.com/english/financial-calendar",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TWSE_2330_PDF",
      "name": "Taiwan Stock Exchange 2330 Company Snapshot PDF",
      "type": "public_stock_price",
      "url": "https://www.twse.com.tw/pdf/en/2330_en.pdf",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_PCHOME_2330",
      "name": "PChome 股市 2330 價量走勢",
      "type": "public_stock_price",
      "url": "https://pchome.megatime.com.tw/stock/sid2330.html",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_REUTERS_TECH_SYMPOSIUM",
      "name": "Reuters via MarketScreener - TSMC says global chip market to hit $1.5 trillion by 2030",
      "type": "public_news",
      "url": "https://www.marketscreener.com/news/tsmc-says-global-chip-market-to-hit-1-5-trillion-by-2030-as-ai-drives-growth-ce7f5bdcd08cf62d",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_FOCUS_TAIWAN_TECH_SYMPOSIUM",
      "name": "Focus Taiwan - TSMC touts advanced packaging, 2nm progress at tech symposium",
      "type": "public_news",
      "url": "https://focustaiwan.tw/sci-tech/202605140021",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_AMD_VENICE_2NM",
      "name": "AMD IR - Venice on TSMC 2nm Process Technology",
      "type": "public_company_news",
      "url": "https://ir.amd.com/news-events/press-releases/detail/1287/amd-announces-production-ramp-of-next-generation-amd-epyc-processor-venice-on-tsmc-2nm-process-technology",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TAIPEI_TIMES_TEL",
      "name": "Taipei Times / Reuters - Tokyo Electron unit will not appeal TSMC trade secrets ruling",
      "type": "public_news",
      "url": "https://www.taipeitimes.com/News/topic/TSMC",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TAIPEI_TIMES_HUAWEI",
      "name": "Taipei Times - Huawei touts chip breakthrough to close TSMC gap",
      "type": "public_news",
      "url": "https://www.taipeitimes.com/News/biz/archives/2026/05/26/2003857959",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TOMSHARDWARE_ARIZONA",
      "name": "Tom's Hardware - TSMC allocates $20 billion to Arizona expansion",
      "type": "public_news",
      "url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-allocates-usd20-billion-to-arizona-expansion-project-faces-water-and-labor-shortages-complicated-by-visa-rules",
      "retrieved_at": "2026-05-26"
    },
    {
      "id": "SRC_TWSE_T86",
      "name": "TWSE 三大法人買賣超日報",
      "type": "public_stock_price",
      "url": "https://www.twse.com.tw/zh/trading/foreign/t86.html",
      "retrieved_at": "2026-12-16"
    },
    {
      "id": "SRC_MOPS_T05ST01",
      "name": "MOPS 歷史重大訊息",
      "type": "official_mops",
      "url": "https://mops.twse.com.tw/mops/web/t05st01",
      "retrieved_at": "2026-12-16"
    },
    {
      "id": "SRC_TSMC_MONTHLY_REVENUE",
      "name": "TSMC Investor Relations - Monthly Revenue",
      "type": "official",
      "url": "https://investor.tsmc.com/english/monthly-revenue",
      "retrieved_at": "2026-12-16"
    },
    {
      "id": "SRC_SHEET_a40af467b8",
      "name": "MOPS 人工登錄重大訊息",
      "type": "google_sheet_mops",
      "url": "https://mops.twse.com.tw/mops/#/web/t05st01",
      "retrieved_at": "2026-12-16"
    }
  ],
  "mops_material_info": {
    "status": "ok",
    "stock_code": "2330",
    "items": [
      {
        "date": "2026-05-25",
        "time": "20:00:03",
        "company": "2330 台積電",
        "title": "本公司受邀參加機構投資人說明會",
        "summary": "本公司受邀參加機構投資人說明會",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-25",
        "time": "16:12:55",
        "company": "2330 台積電",
        "title": "本公司限制員工權利新股收回註銷完成實收資本額變更登記事宜",
        "summary": "本公司限制員工權利新股收回註銷完成實收資本額變更登記事宜",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-20",
        "time": "17:42:11",
        "company": "2330 台積電",
        "title": "本公司受邀參加機構投資人說明會",
        "summary": "本公司受邀參加機構投資人說明會",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-18",
        "time": "19:12:13",
        "company": "2330 台積電",
        "title": "本公司公告處分世界先進積體電路股份有限公司股票 (補充115/05/15公告)",
        "summary": "本公司公告處分世界先進積體電路股份有限公司股票 (補充115/05/15公告)",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-15",
        "time": "19:24:19",
        "company": "2330 台積電",
        "title": "本公司公告處分世界先進積體電路股份有限公司股票",
        "summary": "本公司公告處分世界先進積體電路股份有限公司股票",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-15",
        "time": "15:15:47",
        "company": "2330 台積電",
        "title": "台積公司擬出售8.1%世界先進公司股權",
        "summary": "台積公司擬出售8.1%世界先進公司股權",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-13",
        "time": "14:29:32",
        "company": "2330 台積電",
        "title": "公告本公司115年度第2期無擔保普通公司債(綠色債券) 主要發行條件",
        "summary": "公告本公司115年度第2期無擔保普通公司債(綠色債券) 主要發行條件",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-12",
        "time": "19:31:56",
        "company": "2330 台積電",
        "title": "公告本公司董事會決議辦理限制員工權利新股收回註銷 減資事宜",
        "summary": "公告本公司董事會決議辦理限制員工權利新股收回註銷 減資事宜",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-12",
        "time": "19:20:15",
        "company": "2330 台積電",
        "title": "本公司代子公司TSMC Arizona Corporation公告 董事會決議增資",
        "summary": "本公司代子公司TSMC Arizona Corporation公告 董事會決議增資",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-12",
        "time": "19:17:00",
        "company": "2330 台積電",
        "title": "本公司董事會核准增資子公司TSMC Arizona",
        "summary": "本公司董事會核准增資子公司TSMC Arizona",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-12",
        "time": "19:13:56",
        "company": "2330 台積電",
        "title": "本公司董事會核准機器設備、不動產及資本化租賃資產資本預算案",
        "summary": "本公司董事會核准機器設備、不動產及資本化租賃資產資本預算案",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      },
      {
        "date": "2026-05-12",
        "time": "18:52:22",
        "company": "2330 台積電",
        "title": "本公司訂定民國115年第一季之現金股利除息交易日",
        "summary": "本公司訂定民國115年第一季之現金股利除息交易日",
        "source_id": "SRC_SHEET_a40af467b8",
        "source_url": "https://mops.twse.com.tw/mops/#/web/t05st01"
      }
    ],
    "source_id": "SRC_MOPS_T05ST01",
    "source_url": "https://mops.twse.com.tw/mops/web/t05st01",
    "retrieved_at": "2026-12-16T17:39:29+08:00",
    "entry_mode": "google_sheet_manual",
    "error": ""
  }
};
