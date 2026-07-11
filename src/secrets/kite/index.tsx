import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function KiteSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The kite"
      blurb="Grab the string. Fly it against the sky. Score is airtime."
    />
  );
}
