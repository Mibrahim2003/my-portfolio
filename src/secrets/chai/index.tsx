import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function ChaiSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="Chai on the wall"
      blurb="A rotating thought, quote, or unpopular opinion with every click."
    />
  );
}
