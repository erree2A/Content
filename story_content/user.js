window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script205 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script206 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script207 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script208 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script209 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script210 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script211 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script212 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script213 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script214 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script215 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script216 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script217 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script218 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script219 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script220 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script221 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script222 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script223 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script224 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script225 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script226 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script227 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script228 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script229 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script230 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script231 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script232 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script233 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script234 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script235 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script236 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script237 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script238 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script239 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

window.Script240 = function()
{
  (function(){
    var playerDiv = document.documentElement; // الصفحة كلها

    if (!document.fullscreenElement) {
        // دخول Full Screen
        if (playerDiv.requestFullscreen) {
            playerDiv.requestFullscreen();
        } else if (playerDiv.mozRequestFullScreen) { // Firefox
            playerDiv.mozRequestFullScreen();
        } else if (playerDiv.webkitRequestFullscreen) { // Chrome, Safari, Opera
            playerDiv.webkitRequestFullscreen();
        } else if (playerDiv.msRequestFullscreen) { // IE/Edge
            playerDiv.msRequestFullscreen();
        }

        // تكبير خفيف جداً داخل Full Screen (اختياري)
        setTimeout(function(){
            playerDiv.style.transform = "scale(1.05)";       // تكبير 5%
            playerDiv.style.transformOrigin = "top center"; // نقطة التكبير
        }, 100); // تأخير بسيط لضمان دخول Full Screen أولاً

    } else {
        // خروج من Full Screen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }

        // رجوع للحجم الطبيعي
        playerDiv.style.transform = "scale(1)";
        playerDiv.style.transformOrigin = "top center";
    }
})();

}

};
