export default defineEventHandler(async(event) => {
    const config = useRuntimeConfig();
    const headers = getHeaders(event);
    
    let client_ip = headers['cf-connecting-ip'] || '';

    function isISO8601WithTimezone(str) {
        const regex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/;
        return regex.test(str);
    }

    let canAccess = true
    let pageNotfound = false
    let range = false
    let dateFromRaw = null
    let dateToRaw = null
    let dateFrom = null
    let dateTo = null
    let special = false
    try {
        const res = await $fetch(`${config.public.PUBLIC_FE_BUCKET}frontend/${config.public.ENV}/maintenance.json`);

        if (res.special) special = true

        if (res[`force_${config.public.APPLICATION}`]) {
            canAccess = false
        } else if (res.range && res.range_apps && res.range_apps.includes(config.public.APPLICATION)) {
            if (res.range_from && res.range_to && isISO8601WithTimezone(res.range_from) && isISO8601WithTimezone(res.range_to)) {
                range = true
                dateFrom = new Date(res.range_from); //convert it to date object
                dateTo = new Date(res.range_to);
                dateFromRaw = res.range_from;
                dateToRaw = res.range_to;
                const now = new Date(); //get now time to compare with maintanence date from & to 

                if (now >= dateFrom && now <= dateTo) {
                    canAccess = false;
                }
            }
        }
        if (!canAccess && res[`${config.public.APPLICATION}_404`]) {
            pageNotfound = true
        }
        // Add MERCHANT and build for maintenance; Remove MERCHANT and build for Normal flow
        if ([].includes(config.public.MERCHANT)) {
            canAccess = false
        }

        if (!canAccess && client_ip != '' && res.allow_ip && typeof res.allow_ip == 'object' && Array.isArray(res.allow_ip) && res.allow_ip.length > 0) {
            if (res.allow_ip.includes(client_ip)) {
                canAccess = true;
            }
        }
    } catch (e) {}

    try {
        if(!['production'].includes(config.public.ENV)) {
            const res = await $fetch(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/maintenance.json`);
    
            if (res.special) special = true;
    
            const now = new Date();
    
            if (res.is_force == '1') {
                canAccess = false;
            } else if (res.status == '1' && res.apps && res.apps.includes(config.public.APPLICATION)) {
                if (res.type == 'range' && isISO8601WithTimezone(res.date_from) && isISO8601WithTimezone(res.date_to)) {
                    range = true;
                    dateFromRaw = res.date_from;
                    dateToRaw = res.date_to;
                    dateFrom = new Date(res.date_from);
                    dateTo = new Date(res.date_to);
    
                    if (now >= dateFrom && now <= dateTo) {
                        canAccess = false;
                    }
                }
    
                if (res.type == 'manual' && isISO8601WithTimezone(res.date_from)) {
                    dateFromRaw = res.date_from;
                    dateFrom = new Date(res.date_from);
    
                    if (now >= dateFrom) {
                        canAccess = false;
                    }
                }
            }
    
            if (!canAccess && res[`${config.public.APPLICATION}_404`]) {
                pageNotfound = true;
            }
    
            // Add MERCHANT for maintenance; Remove for normal flow
             if ([].includes(config.public.MERCHANT)) {
                canAccess = false
            }
    
            if (!canAccess && client_ip != '' && res.allow_ip && typeof res.allow_ip == 'object' && Array.isArray(res.allow_ip) && res.allow_ip.length > 0) {
                if (res.allow_ip.includes(client_ip)) {
                    canAccess = true;
                }
            }
        }
    } catch (e) {}


    if (!canAccess) {
        if (pageNotfound) {
            return `
                <!DOCTYPE html>
                <html lang="en"><head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <meta name="robots" content="noindex,nofollow">
                    <meta name="googlebot" content="noindex,nofollow">
                    <title>404 Page Not Found</title>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            text-align: center;
                            padding: 50px;
                        }
                        h1 {
                            font-size: 100px;
                            color: #2E3A59;
                        }
                        p {
                            font-size: 18px;
                            color: #555;
                        }
                        .container {
                            display: inline-block;
                            text-align: center;
                            margin-top: 50px;
                        }
                        .button {
                            display: inline-block;
                            padding: 10px 20px;
                            background-color: #007BFF;
                            color: white;
                            text-decoration: none;
                            font-size: 16px;
                            border-radius: 5px;
                            margin-top: 20px;
                        }
                        .button:hover {
                            background-color: #0056b3;
                        }
                        .icon {
                            font-size: 100px;
                            margin-bottom: 20px;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="icon">🔍</div>
                        <h1>404</h1>
                        <p>Page Not Found</p>
                        <p>We're sorry, the page you requested could not be found. Please go back to the homepage.</p>
                        <!-- <a href="/" class="button">Go Home</a> -->
                    </div>
                </body>
                </html>
            `
        } else if (special) {
            return `
                <!DOCTYPE html>
                <html>
                    <head>
                        <title>Maintenance</title>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <meta name="robots" content="noindex,nofollow">
                        <meta name="googlebot" content="noindex,nofollow">
                        <style>
                            body {
                                background: #FFF;
                                text-align: center;
                                color: #000;
                                font-family: 'Montserrat', sans-serif;
                                margin: 0;
                            }
                            .main-wrapper, .inner-wrapper {
                                /*background: #120E16;*/
                            }
                            .logo{
                                width: 100%;
                                max-width: 400px;
                                padding: 20px;
                                margin: 30px;
                            }
    
                            .top-section{
                                background-image: url('https://common-public.s3.ap-southeast-1.amazonaws.com/backend/10/maintenance_bg.png') !important;
                                background-size: cover;
                                background-repeat: no-repeat;
                            }
                            .top-content{
                                display: flex;
                                flex-direction: row;
                                align-items: center;
                                justify-content: center;
                                color: #FFF;
                            }
                            .top-title{
                                font-size: 2.5rem;
                                font-weight: 700;
                            }
                            .top-maintenance{
                                font-size: 1.0rem;
                                font-weight: 500;
                            }
    
                            .bottom-section{
                                max-width: 1200px;
                                margin: 20px auto;
                            }
    
                            .bottom-title{
                                color: #0043F8;
                                font-weight: 600;
                                font-size: 18px;
                            }
    
                            .bottom-contents{
                                padding: 10px;
                                max-width: 75%;
                                margin: 20px auto;
                                line-height: 2;
                            }
    
                            .text-blue{
                                color: #0043F8;
                                text-decoration: underline;
                                font-weight: 600;
                            }
    
                            .m-dev{
                                display: none;
                            }
    
                            .d-dev{
                                display: flex;
                                flex-direction: column;
                                align-items: flex-start;
                                gap: 1rem;
                            }
    
                            @media only screen and (max-width: 800px) {
                                .top-section{
                                    background-image: url('https://common-public.s3.ap-southeast-1.amazonaws.com/backend/10/maintenance_bg_mob.png') !important;
                                    background-size: cover;
                                    background-repeat: no-repeat;
                                    background-position: center;
                                }
                                .top-content{
                                    display: flex;
                                    flex-direction: column;
                                    align-items: center;
                                    justify-content: center;
                                    color: #FFF;
                                }
    
                                .top-title {
                                    font-size: 2rem;
                                    font-weight: 700;
                                }
                                .top-maintenance {
                                    font-size: 0.85rem;
                                    font-weight: 500;
                                }
    
                                .logo {
                                    width: 100%;
                                    max-width: 300px;
                                    padding: 20px;
                                    margin: 0px 0px 20px 0px;
                                }
    
                                .bottom-title{
                                    font-size: 15px;
                                }
    
                                .bottom-contents{
                                    font-size: 14px;
                                }
    
                                .m-dev{
                                    display: flex;
                                    margin: 10% 5% 0;
                                    flex-direction: column;
                                    gap: 1rem;
                                }
    
                                .d-dev{
                                    display: none;
                                }
                            }

                            /* Style for the buttons */
                            .language-btn-container {
                                display: flex;
                                gap: 5px;
                                position: absolute;
                                top: 10px;
                                right: 50%;
                                transform: translateX(50%);
                            }

                            .language-btn {
                                padding: 5px 10px;
                                border: none;
                                border-radius: 5px;
                                cursor: pointer;
                                transition: all 0.3s;
                                font-weight: 600;
                            }

                            .language-btn:hover {
                                background-color: #6a92bc;
                            }

                            .language-btn.active {
                                background-color: #007bff;
                                color: white;
                            }

                            @media only screen and (max-width: 800px) {
                                .language-btn {
                                    padding: 4px 8px;
                                    font-weight: 600;
                                }
                            }
                        </style>
                    </head>
                    <body>
                        <div class="top-section text-center">
                            <div class="top-content">
                                <div class="language-btn-container">
                                    <button type="button" class="language-btn" data-lang="TH">TH</button>
                                    <button type="button" class="language-btn" data-lang="EN">EN</button>
                                    <button type="button" class="language-btn" data-lang="CN">CN</button>
                                </div>
                                <div style="display:none" id="timerDataEl" data-range="${range}" data-time="${dateTo}"></div>
                                <div class="top-title m-dev">
                                    <div>System Under Maintenance</div>
                                    <div class="top-maintenance" style="display:none" id="timerRangeElM"></div>
                                    <div class="top-maintenance" style="display:none" id="timerCountdownElM">Loading...</div>
                                </div>
                                <img class="logo" src="https://common-public.s3.ap-southeast-1.amazonaws.com/backend/10/maintenance.png" alt="Maintenance" />
                                <div class="top-title d-dev">
                                    <div>System Under Maintenance</div>
                                    <div class="top-maintenance" style="display:none" id="timerRangeElD"></div>
                                    <div class="top-maintenance" style="display:none" id="timerCountdownElD">Loading...</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bottom-section">
                            <div id="en_content" style="display: none;">
                                <div class="bottom-contents">
                                    <div class="bottom-title">Dear Players,</div>
                                    <div>We want to inform you that our online casino is currently undergoing scheduled maintenance to enhance your gaming experience. During this time, access to our platform may be temporarily unavailable.</div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">🔧 Why Maintenance?</div>
                                    <div>We are improving our system’s security, speed, and reliability to provide you with a smoother, safer, and more exciting gaming environment.</div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">⏳ Estimated Downtime:</div>
                                    <div style="display:flex; justify-content: center;">Time Left:&nbsp;<div id="timerCountdownElEn">Loading...</div></div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">✅ What Happens Next?</div>
                                    <div>Your account balance, bonuses, and game progress remain safe.</div>
                                    <div>Once maintenance is complete, you can resume playing without any issues.</div>
                                    <div>As a token of appreciation, we may have special rewards for you after the update! 🎁</div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">💬 Need Assistance?</div>
                                    <div>Our support team is available 24/7. If you have any questions, please contact us at </div>
                                    <div>📞 Thailand</div>
                                    <div>CS Line: <a href="https://lin.ee/iYHyX4r" target="_blank">https://lin.ee/iYHyX4r</a></div>
                                    <div>CS Telegram: <a href="https://t.me/jw8thai" target="_blank">https://t.me/jw8thai</a></div>
                                    <div>📞 Malaysia</div>
                                    <div>CS Livechat: <a href="https://direct.lc.chat/16947423/" target="_blank">https://direct.lc.chat/16947423/</a></div>
                                    <div>CS Telegram: <a href="https://t.me/JW8CSmyr" target="_blank">https://t.me/JW8CSmyr</a></div>
                                    <div>CS WhatsApp: <a href="https://wa.link/x2mh6q" target="_blank">https://wa.link/x2mh6q</a></div>
                                    <div>📞 Singapore</div>
                                    <div>CS Livechat: <a href="https://direct.lc.chat/16947423/" target="_blank">https://direct.lc.chat/16947423/</a></div>
                                    <div>CS Telegram: <a href="https://t.me/Jw8sgdcs" target="_blank">https://t.me/Jw8sgdcs</a></div>
                                    <div>CS WhatsApp: <a href="https://wa.me/6580636159" target="_blank">https://wa.me/6580636159</a></div>
                                </div>
                                <div class="bottom-contents">
                                    <div>We appreciate your patience and trust. Thank you for being a valued part of our gaming community!</div>
                                    <div class="bottom-title">🎰 jw8 Team</div>
                                </div>
                            </div>

                            <div id="cn_content" style="display: none;">
                                <div class="bottom-contents">
                                    <div class="bottom-title">亲爱的玩家，</div>
                                    <div>我们要通知您，我们的在线赌场目前正在进行计划维护，以提升您的游戏体验。在此期间，您可能暂时无法访问我们的平台。</div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">🔧 为什么要维护？</div>
                                    <div>我们正在升级系统的安全性、速度和稳定性，为您提供更流畅、更安全、更刺激的游戏环境。</div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">⏳ 预计维护时间：</div>
                                    <div style="display:flex; justify-content: center;">预计时间:&nbsp;<div style="display:block" id="timerCountdownElCn">Loading...</div></div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">✅ 维护后会发生什么？</div>
                                    <div>您的账户余额、奖金和游戏进度将保持安全。</div>
                                    <div>维护完成后，您可以正常恢复游戏，不会受到影响。</div>
                                    <div>作为感谢，维护结束后可能会有特别奖励送给您！ 🎁</div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">💬 需要帮助？</div>
                                    <div>我们的客服团队24/7在线，如果您有任何疑问，请随时联系我们：</div>
                                    <div>📞 泰国</div>
                                    <div>CS Line: <a href="https://lin.ee/iYHyX4r" target="_blank">https://lin.ee/iYHyX4r</a></div>
                                    <div>CS Telegram: <a href="https://t.me/jw8thai" target="_blank">https://t.me/jw8thai</a></div>
                                    <div>📞 马来西亚</div>
                                    <div>CS在线客服: <a href="https://direct.lc.chat/16947423/" target="_blank">https://direct.lc.chat/16947423/</a></div>
                                    <div>CS Telegram: <a href="https://t.me/JW8CSmyr" target="_blank">https://t.me/JW8CSmyr</a></div>
                                    <div>CS WhatsApp: <a href="https://wa.link/x2mh6q" target="_blank">https://wa.link/x2mh6q</a></div>
                                    <div>📞 新加坡</div>
                                    <div>CS在线客服: <a href="https://direct.lc.chat/16947423/" target="_blank">https://direct.lc.chat/16947423/</a></div>
                                    <div>CS Telegram: <a href="https://t.me/Jw8sgdcs" target="_blank">https://t.me/Jw8sgdcs</a></div>
                                    <div>CS WhatsApp: <a href="https://wa.me/6580636159" target="_blank">https://wa.me/6580636159</a></div>
                                </div>
                                <div class="bottom-contents">
                                    <div>感谢您的耐心等待和支持！我们期待很快在游戏中与您相见！</div>
                                    <div class="bottom-title">🎰 jw8 团队</div>
                                </div>
                            </div>

                            <div id="th_content" style="display: block;">
                                <div class="bottom-contents">
                                    <div class="bottom-title">เรียนผู้เล่นทุกท่าน,</div>
                                    <div>เราขอแจ้งให้ทราบว่า คาสิโนออนไลน์ของเรากำลังอยู่ระหว่างการปิดปรับปรุงระบบ เพื่อพัฒนาและปรับปรุงประสบการณ์การเล่นเกมของคุณ ในช่วงเวลานี้ คุณอาจไม่สามารถเข้าถึงแพลตฟอร์มของเราได้ชั่วคราว</div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">🔧 ทำไมต้องปรับปรุงระบบ?</div>
                                    <div>เรากำลังเสริมสร้าง ความปลอดภัย ความเร็ว และความเสถียรของระบบ เพื่อให้คุณได้รับ ประสบการณ์การเล่นเกมที่ราบรื่น ปลอดภัย และน่าตื่นเต้นยิ่งขึ้น</div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">⏳ ระยะเวลาปิดปรับปรุงโดยประมาณ:</div>
                                    <div style="display:flex; justify-content: center;">เวลาโดยประมาณ:&nbsp;<div style="display:block" id="timerCountdownElTh">Loading...</div></div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">✅ หลังการปรับปรุงจะมีอะไรเปลี่ยนแปลงบ้าง?</div>
                                    <div>ยอดเงิน โบนัส และความคืบหน้าของเกมของคุณยังคงปลอดภัย</div>
                                    <div>เมื่อการปรับปรุงเสร็จสิ้น คุณสามารถกลับมาเล่นเกมได้ตามปกติ</div>
                                    <div>เพื่อเป็นการขอบคุณ เราอาจมีรางวัลพิเศษสำหรับคุณหลังจากอัปเดตเสร็จสิ้น! 🎁</div>
                                </div>
                                <div class="bottom-contents">
                                    <div class="bottom-title">💬 ต้องการความช่วยเหลือ?</div>
                                    <div>ทีมสนับสนุนของเราพร้อมให้บริการ ตลอด 24 ชั่วโมงทุกวัน หากมีข้อสงสัย โปรดติดต่อเราที่:</div>
                                    <div>📞 ประเทศไทย</div>
                                    <div>CS Line: <a href="https://lin.ee/iYHyX4r" target="_blank">https://lin.ee/iYHyX4r</a></div>
                                    <div>CS Telegram: <a href="https://t.me/jw8thai" target="_blank">https://t.me/jw8thai</a></div>
                                    <div>📞 มาเลเซีย</div>
                                    <div>CS แชทสด: <a href="https://direct.lc.chat/16947423/" target="_blank">https://direct.lc.chat/16947423/</a></div>
                                    <div>CS Telegram: <a href="https://t.me/JW8CSmyr" target="_blank">https://t.me/JW8CSmyr</a></div>
                                    <div>CS WhatsApp: <a href="https://wa.link/x2mh6q" target="_blank">https://wa.link/x2mh6q</a></div>
                                    <div>📞 สิงคโปร์</div>
                                    <div>CS แชทสด: <a href="https://direct.lc.chat/16947423/" target="_blank">https://direct.lc.chat/16947423/</a></div>
                                    <div>CS Telegram: <a href="https://t.me/Jw8sgdcs" target="_blank">https://t.me/Jw8sgdcs</a></div>
                                    <div>CS WhatsApp: <a href="https://wa.me/6580636159" target="_blank">https://wa.me/6580636159</a></div>
                                </div>
                                <div class="bottom-contents">
                                    <div>ขอขอบคุณสำหรับ ความเข้าใจและความไว้วางใจของคุณ! เราหวังว่าจะได้พบคุณอีกครั้งในเร็วๆ นี้!</div>
                                    <div class="bottom-title">🎰 ทีมงาน jw8</div>
                                </div>
                            </div>
                        </div>
                    </body>

                    <script>
                        const buttons = document.querySelectorAll('.language-btn');

                        function setActive(button) {
                            buttons.forEach(btn => btn.classList.remove('active'));
                            button.classList.add('active');
                        }

                        buttons.forEach(button => {
                            button.addEventListener('click', (e) => {
                                const lg = e.target.dataset.lang;
                                setActive(e.target); // Set the active button
                                changeLanguage(lg)
                            });
                        });

                        function changeLanguage(lang) {
                            const en_content_elem = document.getElementById('en_content');
                            const cn_content_elem = document.getElementById('cn_content');
                            const th_content_elem = document.getElementById('th_content');

                            switch(lang) {
                                case 'EN':
                                    en_content_elem.style.display = 'block';
                                    cn_content_elem.style.display = 'none';
                                    th_content_elem.style.display = 'none';
                                    break;
                                case 'CN':
                                    en_content_elem.style.display = 'none';
                                    cn_content_elem.style.display = 'block';
                                    th_content_elem.style.display = 'none';
                                    break;
                                case 'TH':
                                    en_content_elem.style.display = 'none';
                                    cn_content_elem.style.display = 'none';
                                    th_content_elem.style.display = 'block';
                                    break;
                                default:
                                    console.log("Language not supported");
                                    break;
                            }
                        }

                        window.onload = function() {
                            setActive(buttons[0]);
                        }

                        function startTimer(targetTime) {
                            const targetDate = new Date(targetTime); // Convert to Date object
                            const timerElementD = document.getElementById("timerCountdownElD");
                            const timerElementM = document.getElementById("timerCountdownElM");

                            const timerElementEn = document.getElementById("timerCountdownElEn");
                            const timerElementCn = document.getElementById("timerCountdownElCn");
                            const timerElementTh = document.getElementById("timerCountdownElTh");

                            function updateTimer() {
                                const now = new Date(); // Get current time
                                let diff = Math.floor((targetDate - now) / 1000); // Difference in seconds

                                if (diff <= 0) {
                                    timerElementD.textContent = "Time's up!";
                                    timerElementM.textContent = "Time's up!";
                                    timerElementEn.textContent = "Time's up!";
                                    timerElementCn.textContent = "Time's up!";
                                    timerElementTh.textContent = "Time's up!";
                                    clearInterval(timerInterval);
                                    return;
                                }

                                const hours = Math.floor(diff / 3600);
                                const minutes = Math.floor((diff % 3600) / 60);
                                const seconds = diff % 60;
                                timerElementD.textContent = "Time Left: " + hours + "h " + minutes + "m " + seconds + "s";
                                timerElementM.textContent = "Time Left: " + hours + "h " + minutes + "m " + seconds + "s";

                                timerElementEn.textContent = hours + "h " + minutes + "m " + seconds + "s";
                                timerElementCn.textContent = hours + "h " + minutes + "m " + seconds + "s";
                                timerElementTh.textContent = hours + "h " + minutes + "m " + seconds + "s";
                            }

                            updateTimer(); // Run once immediately
                            const timerInterval = setInterval(updateTimer, 1000); // Update every second
                        }

                        // Start the timer with your target date-time
                        const timerDataElement = document.getElementById("timerDataEl");
                        const tgtRange = timerDataElement.getAttribute("data-range");
                        const tgtTime = timerDataElement.getAttribute("data-time");

                        if (tgtRange == 'true' || tgtRange == true) {
                            const timerRangeElementD = document.getElementById("timerRangeElD");
                            timerRangeElementD.style.display = "block";
                            timerRangeElementD.textContent = "Until " + new Date("${dateToRaw}");
                            const timerRangeElementM = document.getElementById("timerRangeElM");
                            timerRangeElementM.style.display = "block";
                            timerRangeElementM.textContent = "Until " + new Date("${dateToRaw}");

                            const timerElementDD = document.getElementById("timerCountdownElD");
                            timerElementDD.style.display = "block";
                            const timerElementMM = document.getElementById("timerCountdownElM");
                            timerElementMM.style.display = "block";

                            startTimer(tgtTime);
                        }
                    </script>
                </html>
            `
        } else {
            return `
                <!DOCTYPE html>
                <html>
                    <head>
                        <title>Maintenance</title>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <meta name="robots" content="noindex,nofollow">
                        <meta name="googlebot" content="noindex,nofollow">
                        <style>
                            body {
                                background: #FFF;
                                text-align: center;
                                color: #000;
                                font-family: 'Montserrat', sans-serif;
                                margin: 0;
                            }
                            .main-wrapper, .inner-wrapper {
                                /*background: #120E16;*/
                            }
                            .logo{
                                width: 100%;
                                max-width: 400px;
                                padding: 20px;
                                margin: 30px;
                            }
    
                            .top-section{
                                background-image: url('https://common-public.s3.ap-southeast-1.amazonaws.com/backend/10/maintenance_bg.png') !important;
                                background-size: cover;
                                background-repeat: no-repeat;
                            }
                            .top-content{
                                display: flex;
                                flex-direction: row;
                                align-items: center;
                                justify-content: center;
                                color: #FFF;
                            }
                            .top-title{
                                font-size: 2.5rem;
                                font-weight: 700;
                            }
                            .top-maintenance{
                                font-size: 1.0rem;
                                font-weight: 500;
                            }
    
                            .bottom-section{
                                max-width: 1200px;
                                margin: 20px auto;
                            }
    
                            .bottom-title{
                                color: #0043F8;
                                font-weight: 600;
                                font-size: 18px;
                            }
    
                            .bottom-contents{
                                padding: 10px;
                                max-width: 75%;
                                margin: 20px auto;
                                line-height: 2;
                            }
    
                            .text-blue{
                                color: #0043F8;
                                text-decoration: underline;
                                font-weight: 600;
                            }
    
                            .m-dev{
                                display: none;
                            }
    
                            .d-dev{
                                display: flex;
                                flex-direction: column;
                                align-items: flex-start;
                                gap: 1rem;
                            }
    
                            @media only screen and (max-width: 800px) {
                                .top-section{
                                    background-image: url('https://common-public.s3.ap-southeast-1.amazonaws.com/backend/10/maintenance_bg_mob.png') !important;
                                    background-size: cover;
                                    background-repeat: no-repeat;
                                    background-position: center;
                                }
                                .top-content{
                                    display: flex;
                                    flex-direction: column;
                                    align-items: center;
                                    justify-content: center;
                                    color: #FFF;
                                }
    
                                .top-title {
                                    font-size: 2rem;
                                    font-weight: 700;
                                }
                                .top-maintenance {
                                    font-size: 0.85rem;
                                    font-weight: 500;
                                }
    
                                .logo {
                                    width: 100%;
                                    max-width: 300px;
                                    padding: 20px;
                                    margin: 0px 0px 20px 0px;
                                }
    
                                .bottom-title{
                                    font-size: 15px;
                                }
    
                                .bottom-contents{
                                    font-size: 14px;
                                }
    
                                .m-dev{
                                    display: flex;
                                    margin: 10% 5% 0;
                                    flex-direction: column;
                                    gap: 1rem;
                                }
    
                                .d-dev{
                                    display: none;
                                }
                            }
                        </style>
                    </head>
                    <body>
                        <div class="top-section text-center">
                            <div class="top-content">
                                <div style="display:none" id="timerDataEl" data-range="${range}" data-time="${dateTo}"></div>
                                <div class="top-title m-dev">
                                    <div>System Under Maintenance</div>
                                    <div class="top-maintenance" style="display:none" id="timerRangeElM"></div>
                                    <div class="top-maintenance" style="display:none" id="timerCountdownElM">Loading...</div>
                                </div>
                                <img class="logo" src="https://common-public.s3.ap-southeast-1.amazonaws.com/backend/10/maintenance.png" alt="Maintenance" />
                                <div class="top-title d-dev">
                                    <div>System Under Maintenance</div>
                                    <div class="top-maintenance" style="display:none" id="timerRangeElD"></div>
                                    <div class="top-maintenance" style="display:none" id="timerCountdownElD">Loading...</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bottom-section">
                            <div class="bottom-contents">
                                <div class="bottom-title">System Under Maintenance</div>
                                <div>System update in progress, please try again later. We apologize for any inconvenience that this may have caused. Should you have any inquiries, please contact our Customer Service Centre.</div>
                            </div>
    
                            <div class="bottom-contents">
                                <div class="bottom-title">系统更新</div>
                                <div>系统更新中，请稍后再尝试。若有不便之处，尽请原谅。若您有任何疑问，请联系我们专业的在线客服。</div>
                            </div>
    
                            <div class="bottom-contents">
                                <div class="bottom-title">Pemeliharaan Sistem</div>
                                <div>Member yang terhormat, kami informasikan bahwa pemeliharaan sistem sedang dalam proses, mohon mencoba lagi nanti. Mohon maaf atas ketidaknyamanan yang terjadi. Apabila anda membutuhkan bantuan, jangan ragu untuk menghubungi kami.</div>
                            </div>
    
                            <div class="bottom-contents">
                                <div class="bottom-title">Bảo Trì Hệ Thống Hệ thống đang bảo trì</div>
                                <div>Quý khách vui lòng kiểm tra lại sau khi hệ thống bảo trì hoàn tất. Mọi thắc mắc vui lòng liên hệ chăm sóc khách hàng 24/7.</div>
                            </div>
    
                            <div class="bottom-contents">
                                <div class="bottom-title">ระบบอยู่ระหว่างการบำรุงรักษา</div>
                                <div>กำลังอัปเดตระบบ โปรดลองอีกครั้งในภายหลัง เราขออภัยในความไม่สะดวกที่อาจเกิดขึ้น หากท่านมีข้อสงสัยประการใด โปรดติดต่อศูนย์บริการลูกค้าของเรา แชทสด.</div>
                            </div>
                        </div>
                    </body>

                    <script>
                        function startTimer(targetTime) {
                            const targetDate = new Date(targetTime); // Convert to Date object
                            const timerElementD = document.getElementById("timerCountdownElD");
                            const timerElementM = document.getElementById("timerCountdownElM");

                            function updateTimer() {
                                const now = new Date(); // Get current time
                                let diff = Math.floor((targetDate - now) / 1000); // Difference in seconds

                                if (diff <= 0) {
                                    timerElementD.textContent = "Time's up!";
                                    timerElementM.textContent = "Time's up!";
                                    clearInterval(timerInterval);
                                    return;
                                }

                                const hours = Math.floor(diff / 3600);
                                const minutes = Math.floor((diff % 3600) / 60);
                                const seconds = diff % 60;
                                timerElementD.textContent = "Time Left: " + hours + "h " + minutes + "m " + seconds + "s";
                                timerElementM.textContent = "Time Left: " + hours + "h " + minutes + "m " + seconds + "s";
                            }

                            updateTimer(); // Run once immediately
                            const timerInterval = setInterval(updateTimer, 1000); // Update every second
                        }

                        // Start the timer with your target date-time
                        const timerDataElement = document.getElementById("timerDataEl");
                        const tgtRange = timerDataElement.getAttribute("data-range");
                        const tgtTime = timerDataElement.getAttribute("data-time");

                        if (tgtRange == 'true' || tgtRange == true) {
                            const timerRangeElementD = document.getElementById("timerRangeElD");
                            timerRangeElementD.style.display = "block";
                            timerRangeElementD.textContent = "Until " + new Date("${dateToRaw}");
                            const timerRangeElementM = document.getElementById("timerRangeElM");
                            timerRangeElementM.style.display = "block";
                            timerRangeElementM.textContent = "Until " + new Date("${dateToRaw}");

                            const timerElementDD = document.getElementById("timerCountdownElD");
                            timerElementDD.style.display = "block";
                            const timerElementMM = document.getElementById("timerCountdownElM");
                            timerElementMM.style.display = "block";

                            startTimer(tgtTime);
                        }
                    </script>
                </html>
            `
        }
    }
})