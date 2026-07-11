import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function TvSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The old TV"
      blurb="Click to turn on. Flip channels. Each one is a favorite show."
    />
  );
}
