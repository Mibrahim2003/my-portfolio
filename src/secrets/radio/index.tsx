import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function RadioSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The radio"
      blurb="What plays while building. Explicit click to enable audio, always."
    />
  );
}
