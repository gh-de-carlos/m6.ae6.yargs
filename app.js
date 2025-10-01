import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import chalk from 'chalk';
import { convertTemp } from './helpers/convert.js';
import { MSG } from './msg.js';

const UNITS = ['C', 'F', 'c', 'f'];

const argv = yargs(hideBin(process.argv))
  .option("temp", {
    alias: "t",
    describe: MSG.DESCRIBE_TEMP,
    type: "number",
    demandOption: chalk.red(MSG.DEMAND_TEMP)
  })
  .option("unidad", {
    alias: "u",
    describe: MSG.DESCRIBE_UNIT,
    type: "string",
    demandOption: chalk.red(MSG.DEMAND_UNIT)
  })
  .check((argv) => {
    if (isNaN(argv.temp)) {
      throw new Error(chalk.red(MSG.INVALID_TEMP));
    }
    // Solo para cumplir con la pauta (uso de chalk). 
    // Es mejor utilizar option(choices: [...])
    if (!UNITS.includes(argv.unidad)) {
      console.log(chalk.yellow(MSG.INVALID_UNIT));
    }
    return true;
  })
  .usage(MSG.USAGE)
  .example(MSG.EXAMPLE_1)
  .example(MSG.EXAMPLE_2)
  .argv;

const converted = convertTemp(argv.temp, argv.unidad);
if ( converted === null ) {
  console.error(chalk.red(MSG.INVALID_UNIT_STRONG));
} else {
  const msg = (argv.unidad.toUpperCase() === 'C')
              ? MSG.C_TO_F(argv.temp, converted)
              : MSG.F_TO_C(argv.temp, converted);

  console.log(chalk.green(msg));
}