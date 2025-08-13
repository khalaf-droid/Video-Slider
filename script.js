function videoURL(link){
    document.getElementById("video").src = link;
}

//لما تدوس على أي صورة thumbnail، بينادي videoURL(url) وبيغير الـ src للفيديو.
//بعد التغيير، الفيديو بيعمل play() تلقائي.