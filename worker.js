// イベントの情報取得 --------------------------------------------------------------------------

function getInfo(day, weekday, isSummerTime) {
    // イベントの種類

    let eventType;
    
    if (day % 6 === 1 && weekday !== "Mon" && weekday !== "Tue") {
        eventType = "赤A";
    } else if (day % 6 === 3 && weekday !== "Tue" && weekday !== "Wed") {
        eventType = "赤B";
    } else if (day % 6 === 5 && weekday !== "Wed" && weekday !== "Thu") {
        eventType = "赤C";
    } else if (day % 4 === 2 && weekday !== "Sun" && weekday !== "Mon") {
        eventType = "黒A";
    } else if (day % 4 === 0 && weekday !== "Sat" && weekday !== "Sun") {
        eventType = "黒B";
    } else {
        eventType = "開催なし";
    }

    // イベントの時間

    let startTime;
    let endTime;

    if (isSummerTime) { // サマータイム
        
    } else { // サマータイム外
        if (eventType === "赤A") {
            startTime = ["01:50", "07:50", "13:50", "19:50"];
            endTime = ["04:40", "10:40", "16:40", "22:40"];
        } else if (eventType === "赤B") {
            startTime = ["02:30", "08:30", "14:30", "19:30"];
            endTime = ["05:20", "11:20", "17:20", "22:20"];
        } else if (eventType === "赤C") {
            startTime = ["03:40", "09:40", "15:40", "19:40"];
            endTime = ["06:30", "12:30", "18:30", "22:30"];
        } else if (eventType === "黒A") {
            startTime = ["02:20", "10:20", "18:20"];
            endTime = ["06:10", "14:10", "22:10"];
        } else if (eventType === "黒B") {
            startTime = ["02:00", "10:00", "18:00"];
            endTime = ["05:50", "13:50", "21:50"];
        }
    }

    // イベントの場所、キャンドル／欠片の数

    let venue;
    let candleNum;

    let cardImage; // カードの背景のURL

    switch (day){
        case 1:
        case 31:
            venue = "草原・洞窟";
            candleNum = "🔴星のキャンドル2本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/DP_cave.webp";
            break;
        case 2:
        case 22:
            venue = "雨林・神殿前";
            candleNum = "⚪光のかけら x200";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/HF_boneyard.webp";
            break;
        case 3:
        case 13:
            venue = "峡谷・夢見";
            candleNum = "🔴星のキャンドル2.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/VT_dream.webp";
            break;
        case 4:
        case 24:
            venue = "捨てられた地・最初のエリア";
            candleNum = "⚪光のかけら x200";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/GW_outer.webp";
            break;
        case 5:
        case 15:
        case 25:
            venue = "書庫・星月夜（海月の入り江）";
            candleNum = "🔴星のキャンドル3.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/VK_jellyfish.webp";
            break;
        case 6:
        case 26:
            venue = "草原・神殿前";
            candleNum = "⚪光のかけら x200";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/DP_temple.webp";
            break;
        case 7:
            venue = "雨林・神殿奥";
            candleNum = "🔴星のキャンドル2.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/HF_temple.webp";
            break;
        case 8:
        case 18:
        case 28:
            venue = "峡谷・スケートリンク";
            candleNum = "⚪光のかけら x200";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/VT_icerink.webp";
            break;
        case 9:
            venue = "捨てられた地・座礁船";
            candleNum = "🔴星のキャンドル2.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/GW_crab.webp";
            break;
        case 10:
        case 20:
        case 30:
            venue = "書庫・星月夜（バラの先）";
            candleNum = "⚪光のかけら x200";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/VK_desert.webp";
            break;
        case 11:
            venue = "草原・楽園";
            candleNum = "🔴星のキャンドル2.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/DP_sanctuary.webp";
            break;
        case 12:
            venue = "雨林・小川";
            candleNum = "⚪光のかけら x200";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/HF_brook.webp";
            break;
        case 14:
            venue = "捨てられた地・戦場";
            candleNum = "⚪光のかけら x200";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/GW_battlefield.webp";
            break;
        case 16:
            venue = "草原・蝶々の住処";
            candleNum = "⚪光のかけら x200";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/DP_butterfly.webp";
            break;
        case 17:
            venue = "雨林・晴れ間";
            candleNum = "🔴星のキャンドル3.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/HF_clearing.webp";
            break;
        case 19:
            venue = "捨てられた地・墓所";
            candleNum = "🔴星のキャンドル2本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/GW_graveyard.webp";
            break;
        case 21:
            venue = "草原・鳥の巣";
            candleNum = "🔴星のキャンドル2.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/DP_birdnest.webp";
            break;
        case 23:
            venue = "峡谷・隠者";
            candleNum = "🔴星のキャンドル3.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/VT_hermit.webp";
            break;
        case 27:
            venue = "雨林・ツリーハウス";
            candleNum = "🔴星のキャンドル3.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/HF_treehouse.webp";
            break;
        case 29:
            venue = "捨てられた地・方舟";
            candleNum = "🔴星のキャンドル3.5本";
            cardImage = "https://jackylaughs.github.io/SkyShardTime/images/GW_ark.webp";
            break;
    }

    return { eventType, startTime, endTime, venue, candleNum, cardImage };
}

// worker本体 ------------------------------------------------------------------------------------------

export default {
    async scheduled(controller, env, ctx) {
        // 時間の取得

        const formatter = new Intl.DateTimeFormat("en-US", {
            timeZone: "America/Los_Angeles",
            timeZoneName: "short",
            year: "numeric",
            month: "numeric",
            weekday: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
        });

        function toDiscordTime(timeStr, y, m, d, isST) { // 表示を日本時間にする
            const mm = String(m).padStart(2, "0");
            const dd = String(d).padStart(2, "0");
            const offset = isST ? "-07:00" :"-08:00";
            const unix = Math.floor(Date.parse(`${y}-${mm}-${dd}T${timeStr}:00${offset}`) / 1000);
            return `<t:${unix}:t>`;
        };

        // 今日の時間の取得

        const parts = formatter.formatToParts(new Date(controller.scheduledTime));

        function getPart(type) {
            return parts.find((part) => part.type === type).value;
        }

        const year = getPart("year");
        const month = getPart("month");
        const weekday = getPart("weekday");
        const day = Number(getPart("day"));
        const hour = getPart("hour");
        const minute = getPart("minute");

        const isSummerTime = getPart("timeZoneName") === "PDT"; // サマータイムならtrue

        const nowTime = `${hour}:${minute}`; // コード内で使う時間

        // 明日の時間の取得

        const nextParts = formatter.formatToParts(new Date(controller.scheduledTime + 24 * 60 * 60 * 1000));

        function getNextPart(type) {
            return nextParts.find((part) => part.type === type).value;
        }

        const nextYear = getNextPart("year");
        const nextMonth = getNextPart("month");
        const nextWeekday = getNextPart("weekday");
        const nextDay = Number(getNextPart("day"));

        const nextIsSummerTime = getNextPart("timeZoneName") === "PDT"; // サマータイムならtrue

        // イベントの情報を受け取る

        let { eventType, startTime, endTime, venue, candleNum, cardImage } = getInfo(day, weekday, isSummerTime); // 今日の情報
        let {
            eventType: nextEventType, 
            startTime: nextStartTime, 
            endTime: nextEndTime, 
            venue: nextVenue, 
            candleNum: nextCandleNum, 
            cardImage: nextCardImage
        } = getInfo(nextDay, nextWeekday, nextIsSummerTime); // 明日の情報

        // カードの表示

        let cardTitle; // カードのタイトル
        let cardColor; // カード左端の色
        let cardTime; // カードの次の時間
        let fields; // カードのフィールド全体

        // 開始時間、終了かつ今日まだある、本日終了かつ明日もある、今日はないが明日はある => length = 3
        // 本日終了かつ明日はない、今日もなくて明日もない => length = 0

        if (eventType === "開催なし") { // 開催なし
            if (nowTime !== "00:00") return;
            cardTitle = "今日の噴出はありません";
            cardColor = 0x212121;

            if (nextEventType !== "開催なし") {
                cardTime = nextStartTime.map((time) => toDiscordTime(time, nextYear, nextMonth, nextDay, nextIsSummerTime)).join("、");

                fields = [
                    {
                        "name": "明日の種類",
                        "value": `${nextCandleNum}`,
                        "inline": false
                    },
                    {
                        "name": "明日の場所",
                        "value": `${nextVenue}`,
                        "inline": false
                    },
                    {
                        "name": "明日の噴出時間",
                        "value": `${cardTime}`,
                        "inline": false
                    }
                ];

                cardImage = nextCardImage;
            } else {
                fields = [];
            }
        } else {
            if (eventType === "赤A" || eventType === "赤B" || eventType === "赤C") {
                cardColor = 0xFF5C5C;
            } else if (eventType === "黒A" || eventType === "黒B") {
                cardColor = 0xc0c0c0;
            }

            if (startTime.includes(nowTime)) { // 開始時間
                cardTitle = "破片の噴出が始まりました！";

                const index = startTime.indexOf(nowTime);
                cardTime = toDiscordTime(endTime[index], year, month, day, isSummerTime);

                fields = [
                    {
                        "name": "種類",
                        "value": `${candleNum}`,
                        "inline": false
                    },
                    {
                        "name": "場所",
                        "value": `${venue}`,
                        "inline": false
                    },
                    {
                        "name": "終了時間",
                        "value": `${cardTime}`,
                        "inline": false
                    }
                ]
            } else if (endTime.includes(nowTime)) { // 終了時間
                const index = endTime.indexOf(nowTime);

                if (startTime[index + 1] === undefined) { // 今日の噴出がすべて終了
                    cardColor = 0x212121;
                    cardTitle = "今日の噴出は終了しました";

                    if (nextEventType !== "開催なし") {
                        cardTime = nextStartTime.map((time) => toDiscordTime(time, nextYear, nextMonth, nextDay, nextIsSummerTime)).join("、");

                        fields = [
                            {
                                "name": "明日の種類",
                                "value": `${nextCandleNum}`,
                                "inline": false
                            },
                            {
                                "name": "明日の場所",
                                "value": `${nextVenue}`,
                                "inline": false
                            },
                            {
                                "name": "明日の噴出時間",
                                "value": `${cardTime}`,
                                "inline": false
                            }
                        ];

                        cardImage = nextCardImage;
                    } else {
                        fields = [];
                    }

                } else { // 今日の噴出がまだある
                    cardTitle = "破片の噴出が終わりました";
                    cardTime = toDiscordTime(startTime[index + 1], year, month, day, isSummerTime);
                    fields = [
                        {
                            "name": "種類",
                            "value": `${candleNum}`,
                            "inline": false
                        },
                        {
                            "name": "場所",
                            "value": `${venue}`,
                            "inline": false
                        },
                        {
                            "name": "次の噴出時間",
                            "value": `${cardTime}`,
                            "inline": false
                        }
                    ]
                }
            } else {
                return;
            }
        }

        // 表示時間

        let cardDate = new Date(controller.scheduledTime).toISOString(); // カードを送信した時間

        // Discordに送信する内容

        let card;

        if (fields.length === 3) {
            card = { // 開催ありのカード内容
                "embeds": [
                    {
                        "title": `${cardTitle}`,
                        "color": cardColor,
                        "image": {
                            "url": `${cardImage}`
                        },
                        "footer": {
                            "text": "闇の破片お知らせ君",
                            "icon_url": "https://jackylaughs.github.io/SkyShardTime/favicon.png"
                        },
                        "timestamp": `${cardDate}`,
                        "fields": fields
                    }
                ]
            };
        } else {
            card = { // 開催なしのカード内容
                "embeds": [
                    {
                        "title": `${cardTitle}`,
                        "description": "明日の噴出はありません",
                        "color": cardColor,
                        "footer": {
                            "text": "闇の破片お知らせ君",
                            "icon_url": "https://jackylaughs.github.io/SkyShardTime/favicon.png"
                        },
                        "timestamp": `${cardDate}`
                    }
                ]
            };
        }

        // Discordに送信する

        const res = await fetch(env.DISCORD_WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(card)
        });

        if (!res.ok) {
            console.error("Discord webhook failed:", res.status, await res.text());
        }
    }
}