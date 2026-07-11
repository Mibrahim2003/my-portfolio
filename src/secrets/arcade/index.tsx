import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function ArcadeSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The arcade cabinet"
      blurb="ORBITRACE as a toy — a tiny pixel F1 car doing laps."
    />
  );
}
