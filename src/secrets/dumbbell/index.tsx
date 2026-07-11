import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function DumbbellSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The dumbbell"
      blurb="Current lifts and streak, as a game stat card."
    />
  );
}
