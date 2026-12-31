declare module 'optionator' {
  interface OptionDefinition {
    option: string;
    alias?: string;
    type: string;
    description: string;
    example?: string;
  }

  interface OptionatorConfiguration {
    prepend?: string;
    append?: string;
    options: OptionDefinition[];
  }

  interface OptionParser<T> {
    parse(argv: string[]): T;
    generateHelp(): string;
  }

  export default function optionator<T>(
    configuration: OptionatorConfiguration
  ): OptionParser<T>;
}
