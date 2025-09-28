/**
 * 姓名判断アプリのメインJavaScript
 * ユーザーインターフェースとイベント処理を担当
 */

// DOM要素の取得
const nameForm = document.getElementById('nameForm');
const resultsSection = document.getElementById('resultsSection');
const resetBtn = document.getElementById('resetBtn');

// フォーム入力要素
const lastNameInput = document.getElementById('lastName');
const firstNameInput = document.getElementById('firstName');

// 結果表示要素
const displayName = document.getElementById('displayName');
const tenKakuElement = document.getElementById('tenKaku');
const jinKakuElement = document.getElementById('jinKaku');
const chiKakuElement = document.getElementById('chiKaku');
const souKakuElement = document.getElementById('souKaku');
const personalityIcon = document.getElementById('personalityIcon');
const personalityType = document.getElementById('personalityType');
const personalityDesc = document.getElementById('personalityDesc');
const adviceText = document.getElementById('adviceText');

/**
 * アプリケーションの初期化
 */
function initializeApp() {
    // イベントリスナーの設定
    setupEventListeners();
    
    // 初期状態の設定
    resetForm();
    
    // アニメーション効果の初期化
    initializeAnimations();
    
    console.log('姓名判断アプリが初期化されました');
}

/**
 * イベントリスナーの設定
 */
function setupEventListeners() {
    // フォーム送信イベント
    nameForm.addEventListener('submit', handleFormSubmit);
    
    // リセットボタンイベント
    resetBtn.addEventListener('click', handleReset);
    
    // 入力フィールドのリアルタイム検証
    lastNameInput.addEventListener('input', handleInputChange);
    firstNameInput.addEventListener('input', handleInputChange);
    
    // Enterキーでの送信を防止（誤操作防止）
    lastNameInput.addEventListener('keypress', handleKeyPress);
    firstNameInput.addEventListener('keypress', handleKeyPress);
}

/**
 * フォーム送信処理
 * @param {Event} event - フォーム送信イベント
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    const lastName = lastNameInput.value.trim();
    const firstName = firstNameInput.value.trim();
    
    // 入力検証
    if (!validateInput(lastName, firstName)) {
        return;
    }
    
    try {
        // 姓名判断を実行
        const result = performSeimeiHandan(lastName, firstName);
        
        // 結果を表示
        displayResults(result);
        
        // 結果セクションにスムーズにスクロール
        scrollToResults();
        
        // 送信ボタンにフィードバック効果
        showSuccessFeedback();
        
    } catch (error) {
        console.error('姓名判断エラー:', error);
        showErrorMessage(error.message);
    }
}

/**
 * 入力検証
 * @param {string} lastName - 姓
 * @param {string} firstName - 名
 * @returns {boolean} - 検証結果
 */
function validateInput(lastName, firstName) {
    // 空欄チェック
    if (!lastName || !firstName) {
        showErrorMessage('姓と名の両方を入力してください');
        highlightEmptyFields(lastName, firstName);
        return false;
    }
    
    // 長さチェック
    if (lastName.length > 10 || firstName.length > 10) {
        showErrorMessage('名前が長すぎます。10文字以内で入力してください');
        return false;
    }
    
    // 不正文字チェック（数字や特殊記号）
    const invalidChars = /[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;
    if (invalidChars.test(lastName) || invalidChars.test(firstName)) {
        showErrorMessage('名前には漢字、ひらがな、カタカナのみ使用できます');
        return false;
    }
    
    return true;
}

/**
 * 結果表示処理
 * @param {Object} result - 姓名判断結果
 */
function displayResults(result) {
    // 名前表示
    displayName.textContent = result.name.fullName;
    
    // 画数表示
    tenKakuElement.textContent = result.results.tenKaku.strokes;
    jinKakuElement.textContent = result.results.jinKaku.strokes;
    chiKakuElement.textContent = result.results.chiKaku.strokes;
    souKakuElement.textContent = result.results.souKaku.strokes;
    
    // 性格診断表示
    personalityIcon.textContent = result.personality.icon;
    personalityType.textContent = result.personality.name;
    personalityDesc.textContent = result.personality.description;
    
    // 助言表示
    adviceText.textContent = result.advice;
    
    // 結果セクションを表示
    resultsSection.style.display = 'block';
    
    // 画数要素にホバー効果とツールチップを追加
    addStrokeTooltips(result.results);
    
    // アニメーション効果
    animateResultsAppear();
    
    console.log('結果表示完了:', result);
}

/**
 * 画数要素にツールチップを追加
 * @param {Object} results - 判断結果
 */
function addStrokeTooltips(results) {
    const strokeItems = document.querySelectorAll('.stroke-item');
    const tooltips = [
        `天格 ${results.tenKaku.strokes}画: ${results.tenKaku.level} - ${results.tenKaku.description}`,
        `人格 ${results.jinKaku.strokes}画: ${results.jinKaku.level} - ${results.jinKaku.description}`,
        `地格 ${results.chiKaku.strokes}画: ${results.chiKaku.level} - ${results.chiKaku.description}`,
        `総格 ${results.souKaku.strokes}画: ${results.souKaku.level} - ${results.souKaku.description}`
    ];
    
    strokeItems.forEach((item, index) => {
        if (tooltips[index]) {
            item.title = tooltips[index];
            item.style.cursor = 'help';
        }
    });
}

/**
 * リセット処理
 */
function handleReset() {
    resetForm();
    hideResults();
    scrollToTop();
    showResetFeedback();
}

/**
 * フォームリセット
 */
function resetForm() {
    nameForm.reset();
    clearFieldErrors();
    lastNameInput.focus();
}

/**
 * 結果セクション非表示
 */
function hideResults() {
    resultsSection.style.display = 'none';
}

/**
 * 入力変更処理
 * @param {Event} event - 入力イベント
 */
function handleInputChange(event) {
    const field = event.target;
    
    // リアルタイム検証
    if (field.value.trim()) {
        clearFieldError(field);
        
        // 文字数表示（オプション）
        updateCharacterCount(field);
    }
}

/**
 * キープレス処理
 * @param {Event} event - キーイベント
 */
function handleKeyPress(event) {
    // Enterキーで次のフィールドにフォーカス移動
    if (event.key === 'Enter') {
        event.preventDefault();
        
        if (event.target === lastNameInput) {
            firstNameInput.focus();
        } else if (event.target === firstNameInput) {
            // 両方入力済みの場合は送信
            if (lastNameInput.value.trim() && firstNameInput.value.trim()) {
                handleFormSubmit(event);
            }
        }
    }
}

/**
 * エラーメッセージ表示
 * @param {string} message - エラーメッセージ
 */
function showErrorMessage(message) {
    // 既存のエラーメッセージを削除
    removeErrorMessage();
    
    // 新しいエラーメッセージを作成
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        background: linear-gradient(135deg, #ff6b6b, #ff5252);
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        margin: 16px 0;
        text-align: center;
        font-weight: 500;
        box-shadow: 0 4px 16px rgba(255, 107, 107, 0.3);
        animation: slideInDown 0.3s ease-out;
    `;
    
    // フォームの前に挿入
    nameForm.parentNode.insertBefore(errorDiv, nameForm);
    
    // 3秒後に自動削除
    setTimeout(removeErrorMessage, 3000);
}

/**
 * エラーメッセージ削除
 */
function removeErrorMessage() {
    const errorMessage = document.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.style.animation = 'slideOutUp 0.3s ease-out';
        setTimeout(() => {
            if (errorMessage.parentNode) {
                errorMessage.parentNode.removeChild(errorMessage);
            }
        }, 300);
    }
}

/**
 * 空欄フィールドのハイライト
 * @param {string} lastName - 姓
 * @param {string} firstName - 名
 */
function highlightEmptyFields(lastName, firstName) {
    if (!lastName) {
        addFieldError(lastNameInput);
    }
    if (!firstName) {
        addFieldError(firstNameInput);
    }
}

/**
 * フィールドエラーの追加
 * @param {HTMLElement} field - 対象フィールド
 */
function addFieldError(field) {
    field.style.borderColor = '#ff6b6b';
    field.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.2)';
}

/**
 * フィールドエラーのクリア
 * @param {HTMLElement} field - 対象フィールド
 */
function clearFieldError(field) {
    field.style.borderColor = '';
    field.style.boxShadow = '';
}

/**
 * 全フィールドエラーのクリア
 */
function clearFieldErrors() {
    clearFieldError(lastNameInput);
    clearFieldError(firstNameInput);
}

/**
 * 文字数更新表示
 * @param {HTMLElement} field - 対象フィールド
 */
function updateCharacterCount(field) {
    const maxLength = 10;
    const currentLength = field.value.length;
    const remaining = maxLength - currentLength;
    
    // 文字数表示要素を取得または作成
    let countDisplay = field.nextElementSibling;
    if (!countDisplay || !countDisplay.classList.contains('char-count')) {
        countDisplay = document.createElement('div');
        countDisplay.className = 'char-count';
        field.parentNode.appendChild(countDisplay);
    }
    
    countDisplay.textContent = `${currentLength}/${maxLength}`;
    countDisplay.style.cssText = `
        font-size: 0.8rem;
        color: ${remaining < 3 ? '#ff6b6b' : '#6c757d'};
        text-align: right;
        margin-top: 4px;
    `;
}

/**
 * 結果セクションにスクロール
 */
function scrollToResults() {
    setTimeout(() => {
        resultsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
}

/**
 * トップにスクロール
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/**
 * 成功フィードバック表示
 */
function showSuccessFeedback() {
    const submitBtn = nameForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span class="btn-text">完了!</span> <span class="btn-icon">✨</span>';
    submitBtn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
    
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
    }, 2000);
}

/**
 * リセットフィードバック表示
 */
function showResetFeedback() {
    const resetButton = resetBtn;
    const originalText = resetButton.innerHTML;
    
    resetButton.innerHTML = '<span class="btn-text">リセット完了</span> <span class="btn-icon">✅</span>';
    
    setTimeout(() => {
        resetButton.innerHTML = originalText;
    }, 1500);
}

/**
 * アニメーション効果の初期化
 */
function initializeAnimations() {
    // CSSアニメーション用のスタイルを動的に追加
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInDown {
            from {
                transform: translateY(-20px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutUp {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(-20px);
                opacity: 0;
            }
        }
        
        @keyframes fadeInScale {
            from {
                transform: scale(0.8);
                opacity: 0;
            }
            to {
                transform: scale(1);
                opacity: 1;
            }
        }
        
        .animate-appear {
            animation: fadeInScale 0.6s ease-out;
        }
    `;
    document.head.appendChild(style);
}

/**
 * 結果表示のアニメーション
 */
function animateResultsAppear() {
    const cards = resultsSection.querySelectorAll('.stroke-item, .personality-card, .advice-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

/**
 * ページ読み込み完了時の初期化
 */
document.addEventListener('DOMContentLoaded', initializeApp);

/**
 * ページ離脱時の確認（入力中の場合）
 */
window.addEventListener('beforeunload', function(event) {
    const lastName = lastNameInput.value.trim();
    const firstName = firstNameInput.value.trim();
    
    if (lastName || firstName) {
        event.preventDefault();
        event.returnValue = '';
        return '入力中のデータが失われます。本当にページを離れますか？';
    }
});

/**
 * エクスポート（テスト用）
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateInput,
        initializeApp,
        handleFormSubmit
    };
}