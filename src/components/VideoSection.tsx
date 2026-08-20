import {VideoSection_info} from "../server.ts";

function VideoSection() {
    return (
        <div>
            <section className="container-fluid section-padding">
                <div className="container outline-secondary">
                    <div className="row align-center">
                        <iframe width="514" height="289" src={VideoSection_info.videoSrc} allowFullScreen className="text-field"></iframe>
                        <div className="text-field">
                            <h2 className="title my-3">{VideoSection_info.title}<span className="text-primary">{VideoSection_info.primaryTitle}</span></h2>
                            <p className="text">{VideoSection_info.text}</p>
                            <button className="btn-secondary p-2">More</button>
                        </div>
                    </div>
                </div>
            </section>
            <section className="container section-padding">
                <div className="container outline-secondary">
                    <div className="row align-center">
                        <div className="text-field">
                            <h2 className="title my-3">{VideoSection_info.title}<span className="text-primary">{VideoSection_info.primaryTitle}</span></h2>
                            <p className="text">{VideoSection_info.text}</p>
                            <button className="btn-secondary p-2">More</button>
                        </div>
                        <iframe width="514" height="289" src={VideoSection_info.videoSrc} allowFullScreen className="text-field"></iframe>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default VideoSection;
