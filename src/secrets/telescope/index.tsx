import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function TelescopeSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The telescope"
      blurb="Tonight's actual sky over your location — moon phase, planets, bright stars."
    />
  );
}
