import { profile } from "@/content/profile";
import { Glyph } from "@/hud/Glyph";
import { Optics } from "@/hud/Optics";

export function Profile() {
  return (
    <>
      <div className="seal">
        <Optics />
      </div>
      <div className="identity">
        <h1>{profile.name}</h1>
        <p>{profile.role}</p>
      </div>
      <div className="credentials">
        <a
          className="credential"
          href="#experience"
          aria-label={
            profile.experience + " of experience. View career timeline"
          }
        >
          <Glyph name="experience" size={30} />
          <strong>{profile.experience}</strong>
          <span>Experience</span>
        </a>
        <a
          className="credential"
          href="#education"
          aria-label={profile.honor + ". View education"}
        >
          <Glyph name="award" size={30} />
          <strong>{profile.honor}</strong>
          <span>Academic honor</span>
        </a>
      </div>
      <div className="profile-actions">
        <a href="#projects" className="action primary">
          View projects <Glyph name="next" size={18} />
        </a>
        <a href="#contact" className="action secondary">
          <Glyph name="contact" size={17} />
          Contact
        </a>
      </div>
    </>
  );
}
