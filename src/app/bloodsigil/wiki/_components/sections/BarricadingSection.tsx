import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";
import {
  Key,
  Prose,
  SubHeading,
} from "@/app/bloodsigil/wiki/_components/Primitives";

const section = wikiSections.barricading;
const headings = section.headings;

export function BarricadingSection() {
  return (
    <div className="space-y-12">
      <SubHeading id={headings.buildables.id} title={headings.buildables.title}>
        <Prose>
          <p>
            Barricading (usually just called{" "}
            <span className="text-wiki-parchment">cading</span>) starts
            with the props scattered around the map: furniture, crates,
            shelving, appliances. Grab one with <Key>E</Key>, use the scroll
            wheel to push or pull it, and hold <Key>R</Key> while moving the
            mouse to rotate it. Each buildable has health that determines how
            much punishment it can withstand.
          </p>
        </Prose>
      </SubHeading>

      <SubHeading id={headings.nails.id} title={headings.nails.title}>
        <Prose>
          <p>
            Use the Hammer&apos;s secondary attack to nail buildables to walls,
            floors, or other buildables. Each buildable supports up to 4 nails.
            Nails create rigid constraints between objects, holding your
            barricade together.
          </p>
        </Prose>
        <ul className="text-wiki-body mt-5 max-w-[72ch] list-disc space-y-2 pl-5 text-sm">
          <li>
            Nailing to the world creates a{" "}
            <span className="text-wiki-parchment">Foundation</span>. The
            buildable freezes in place and anchors everything connected to it
          </li>
          <li>
            Foundations anchor entire{" "}
            <span className="text-wiki-parchment">clusters</span> (up to 3 hops
            from a foundation) of connected buildables
          </li>
          <li>
            Each nail contributes a quarter of the buildable&apos;s base health;
            repairs grant 5s of reinforced 10% damage reduction
          </li>
          <li>
            Hold <Key>R</Key> on a buildable with the Hammer to remove all its
            nails
          </li>
          <li>
            Destroying a foundation can collapse the entire cluster it supports
          </li>
        </ul>
      </SubHeading>

      <SubHeading id={headings.health.id} title={headings.health.title}>
        <Prose>
          <p>
            Only zombies can damage buildables. Destroying barricade objects
            awards Dark Points to the attacker. When a buildable is destroyed,
            it shatters and is removed from the scene.
          </p>
          <p>
            The Hammer&apos;s primary attack repairs damaged buildables. Keep
            your barricades maintained. Neglected walls crumble fast.
          </p>
        </Prose>
      </SubHeading>

      <SubHeading id={headings.phasing.id} title={headings.phasing.title}>
        <Prose>
          <p>
            Humans can press <Key>Z</Key> to{" "}
            <span className="text-wiki-parchment">phase</span> through
            foundation buildables at greatly reduced speed. This lets you pass
            through your own barricades without dismantling them, though
            you&apos;re vulnerable while phasing.
          </p>
        </Prose>
      </SubHeading>
    </div>
  );
}
