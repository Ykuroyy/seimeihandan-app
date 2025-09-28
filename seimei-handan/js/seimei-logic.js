/**
 * 姓名判断のロジック実装
 * 五格（天格、人格、地格、外格、総格）の計算と性格分析
 */

/**
 * 五格を計算する
 * @param {string} lastName - 姓
 * @param {string} firstName - 名
 * @returns {object} - 五格の結果
 */
function calculateGoKaku(lastName, firstName) {
    const lastNameStrokes = getTotalStrokes(lastName);
    const firstNameStrokes = getTotalStrokes(firstName);
    
    // 天格（祖先格）：姓の総画数
    const tenKaku = lastNameStrokes;
    
    // 地格（初運格）：名の総画数
    const chiKaku = firstNameStrokes;
    
    // 人格（主運格）：姓の最後の文字 + 名の最初の文字
    const lastCharOfLastName = lastName.charAt(lastName.length - 1);
    const firstCharOfFirstName = firstName.charAt(0);
    const jinKaku = getStrokeCount(lastCharOfLastName) + getStrokeCount(firstCharOfFirstName);
    
    // 総格（総運格）：姓名の総画数
    const souKaku = lastNameStrokes + firstNameStrokes;
    
    // 外格（助運格）：総格 - 人格
    const gaiKaku = souKaku - jinKaku;
    
    return {
        tenKaku,
        jinKaku,
        chiKaku,
        souKaku,
        gaiKaku
    };
}

/**
 * 画数から吉凶を判定する
 * @param {number} strokes - 画数
 * @returns {object} - 判定結果
 */
function getLuckLevel(strokes) {
    const luckPatterns = {
        1: { level: '大吉', description: '独立心旺盛で、リーダーシップに優れています' },
        2: { level: '凶', description: '協調性があり、人との繋がりを大切にします' },
        3: { level: '大吉', description: '創造力豊かで、芸術的才能に恵まれています' },
        4: { level: '凶', description: '真面目で努力家、着実に物事を進めます' },
        5: { level: '吉', description: 'バランス感覚に優れ、調和を重視します' },
        6: { level: '吉', description: '責任感が強く、面倒見の良い性格です' },
        7: { level: '吉', description: '直感力に優れ、独創的なアイデアを生み出します' },
        8: { level: '吉', description: '意志が強く、目標に向かって努力を続けます' },
        9: { level: '凶', description: '感受性豊かで、芸術的な才能があります' },
        10: { level: '凶', description: '変化を好み、新しいことにチャレンジします' },
        11: { level: '大吉', description: '直感力と行動力に優れ、人を惹きつける魅力があります' },
        12: { level: '凶', description: '献身的で、周りの人のために尽くします' },
        13: { level: '大吉', description: '知性と創造性を兼ね備え、多才な能力を発揮します' },
        14: { level: '凶', description: '感情豊かで、人の気持ちを理解するのが得意です' },
        15: { level: '大吉', description: '温和で協調性があり、多くの人に愛されます' },
        16: { level: '大吉', description: 'リーダーシップがあり、人をまとめる力があります' },
        17: { level: '吉', description: '意志が強く、困難に立ち向かう勇気があります' },
        18: { level: '吉', description: '責任感が強く、信頼される人格者です' },
        19: { level: '凶', description: '頭脳明晰で、論理的思考力に優れています' },
        20: { level: '凶', description: '慎重派で、計画性を持って行動します' },
        21: { level: '大吉', description: 'エネルギッシュで、何事にも積極的に取り組みます' },
        22: { level: '凶', description: '美的センスに優れ、芸術的な才能があります' },
        23: { level: '大吉', description: '発展性があり、大きな成功を収める可能性があります' },
        24: { level: '大吉', description: '着実に努力を重ね、確実に成果を上げます' },
        25: { level: '吉', description: '知性と感性のバランスが良く、多方面で活躍します' }
    };
    
    // 25より大きい数の場合は、25で割った余りで判定
    const key = strokes > 25 ? (strokes % 25) || 25 : strokes;
    
    return luckPatterns[key] || {
        level: '中吉',
        description: '個性的で独特な魅力を持ち、自分らしい道を歩みます'
    };
}

/**
 * 基本性格を分析する
 * @param {object} goKaku - 五格の結果
 * @returns {object} - 性格分析結果
 */
function analyzePersonality(goKaku) {
    const { jinKaku, chiKaku, souKaku } = goKaku;
    
    // 人格を基本として性格タイプを決定
    const personalityTypes = [
        {
            name: '桜花型',
            icon: '🌸',
            description: '優雅で美しい心を持つあなた。周囲を和ませる温かい存在です。美的センスに優れ、人との調和を大切にします。',
            traits: ['優雅', '調和', '美的感覚', '温和']
        },
        {
            name: '竹林型',
            icon: '🎋',
            description: '芯が強く、困難にも折れない強靭な精神力の持ち主。成長力があり、常に向上心を持って努力します。',
            traits: ['強靭', '成長', '向上心', '忍耐']
        },
        {
            name: '流水型',
            icon: '🌊',
            description: '柔軟性があり、状況に応じて形を変える適応力を持っています。穏やかで、人を包み込む優しさがあります。',
            traits: ['柔軟', '適応', '穏やか', '包容']
        },
        {
            name: '山岳型',
            icon: '⛰️',
            description: 'どっしりとした安定感があり、信頼される存在。責任感が強く、周りの人の支えとなります。',
            traits: ['安定', '信頼', '責任感', '支援']
        },
        {
            name: '雲海型',
            icon: '☁️',
            description: '自由な発想と高い理想を持つ創造的な人。既成概念にとらわれず、新しい道を切り開きます。',
            traits: ['創造', '自由', '理想', '革新']
        },
        {
            name: '星空型',
            icon: '⭐',
            description: '輝く才能と魅力を持ち、多くの人を惹きつけます。直感力に優れ、未来への希望を照らします。',
            traits: ['才能', '魅力', '直感', '希望']
        },
        {
            name: '太陽型',
            icon: '☀️',
            description: 'エネルギッシュで明るい性格。周囲を元気づけ、リーダーシップを発揮します。前向きな行動力があります。',
            traits: ['活力', '明朗', 'リーダー', '前向き']
        },
        {
            name: '月光型',
            icon: '🌙',
            description: '静かな魅力と深い洞察力を持っています。感受性豊かで、人の心を理解する能力に優れています。',
            traits: ['洞察', '感受性', '理解', '静寂']
        }
    ];
    
    // 人格の画数から性格タイプを選択
    const typeIndex = (jinKaku - 1) % personalityTypes.length;
    return personalityTypes[typeIndex];
}

/**
 * ポジティブな助言を生成する
 * @param {object} goKaku - 五格の結果
 * @param {object} personality - 性格分析結果
 * @returns {string} - 助言メッセージ
 */
function generateAdvice(goKaku, personality) {
    const adviceTemplates = [
        `あなたの${personality.traits[0]}な性格は、きっと周りの人に良い影響を与えています。今日もその素晴らしい個性を大切にしてください。`,
        `${personality.traits[1]}という特徴は、あなたの大きな強みです。自信を持って、新しいことにチャレンジしてみましょう。`,
        `今日は${personality.traits[2]}な面を活かせる絶好の日です。直感を信じて行動すると、良い結果が待っています。`,
        `あなたの${personality.traits[3]}さは、必ず実を結びます。焦らず、自分のペースで歩んでいってください。`,
        `運気の流れが良い時期です。${personality.name}の特性を活かして、積極的に人とのつながりを大切にしましょう。`,
        `今日は新しい発見がありそうです。あなたの持つ${personality.traits[0]}な感性で、美しいものを見つけてください。`,
        `困難な状況も、あなたの${personality.traits[1]}さがあれば必ず乗り越えられます。前向きな気持ちを大切に。`,
        `周りの人があなたの${personality.traits[2]}さに救われています。その優しさを忘れずに過ごしてください。`
    ];
    
    // 総格の画数を基に助言を選択
    const adviceIndex = (goKaku.souKaku - 1) % adviceTemplates.length;
    return adviceTemplates[adviceIndex];
}

/**
 * 総合的な姓名判断を実行する
 * @param {string} lastName - 姓
 * @param {string} firstName - 名
 * @returns {object} - 判断結果
 */
function performSeimeiHandan(lastName, firstName) {
    // 入力検証
    if (!lastName || !firstName) {
        throw new Error('姓と名の両方を入力してください');
    }
    
    // 五格計算
    const goKaku = calculateGoKaku(lastName, firstName);
    
    // 各格の吉凶判定
    const tenKakuResult = getLuckLevel(goKaku.tenKaku);
    const jinKakuResult = getLuckLevel(goKaku.jinKaku);
    const chiKakuResult = getLuckLevel(goKaku.chiKaku);
    const souKakuResult = getLuckLevel(goKaku.souKaku);
    const gaiKakuResult = getLuckLevel(goKaku.gaiKaku);
    
    // 性格分析
    const personality = analyzePersonality(goKaku);
    
    // 助言生成
    const advice = generateAdvice(goKaku, personality);
    
    return {
        name: {
            lastName,
            firstName,
            fullName: lastName + firstName
        },
        goKaku,
        results: {
            tenKaku: { ...tenKakuResult, strokes: goKaku.tenKaku },
            jinKaku: { ...jinKakuResult, strokes: goKaku.jinKaku },
            chiKaku: { ...chiKakuResult, strokes: goKaku.chiKaku },
            souKaku: { ...souKakuResult, strokes: goKaku.souKaku },
            gaiKaku: { ...gaiKakuResult, strokes: goKaku.gaiKaku }
        },
        personality,
        advice
    };
}