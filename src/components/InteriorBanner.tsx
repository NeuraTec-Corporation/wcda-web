type Props = {
  title: string;
  label: string;
  photo?: "1" | "4" | "mission";
  animation?: "fadeInUp" | "zoomIn";
  overlay?: "3" | "4";
};

export default function InteriorBanner({
  title, label, photo = "1", animation = "fadeInUp", overlay = "3"
}: Props) {
  return (
    <section style={photo==="mission"?{backgroundAttachment:"scroll",paddingTop:"clamp(150px,18vw,340px)"}:undefined} className="banner-header valign bg-img bg-imgfixed wcda-banner"
      data-overlay-dark={overlay} data-background={photo==="mission"?"/cases/mission.webp":`/wcda-assets/img/slider/${photo}.jpg`}>
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center">
            <h5 className={`wow ${animation}`} data-wow-delay=".1s">
              <i className="icon" aria-hidden="true" />{label}
            </h5>
            <h1 className={`wow ${animation}`} data-wow-delay=".2s">{title}</h1>
          </div>
        </div>
      </div>
    </section>
  );
}
