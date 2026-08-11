/* =========================================================
   HUOKAING THARA ARTICLE AUDIO BROADCAST CONTROLLER
========================================================= */

(() => {
    "use strict";

    const ArticleController = {
        init: function() {
            const broadcastBtn = document.getElementById("broadcastBtn");
            if (broadcastBtn) {
                broadcastBtn.addEventListener("click", () => {
                    this.speakAnnouncement();
                });
            }
            console.log("[ARTICLE SCRIPT]: Initialized successfully.");
        },

        speakAnnouncement: function() {
            if (!('speechSynthesis' in window)) {
                alert("Text-to-speech synthesis is not supported by your browser.");
                return;
            }

            window.speechSynthesis.cancel();

            const textToSpeak = "Official announcement from Huokaing Thara Ecosystem. T-Coin, or Thara Coin, is officially scheduled for market integration. Our engineering teams are completing node synchronization across all decentralized banking modules.";
            
            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            utterance.lang = "en-US";
            utterance.rate = 0.95;
            utterance.pitch = 1.0;

            window.speechSynthesis.speak(utterance);
            console.log("[AUDIO BROADCAST]: Playing T-Coin announcement speech.");
        }
    };

    document.addEventListener("DOMContentLoaded", () => {
        ArticleController.init();
    });
})();
