import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function StarMapSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The moon"
      blurb="The whole sky flips into a star map — constellations, named."
    />
  );
}
