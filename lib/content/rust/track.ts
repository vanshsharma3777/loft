import type { Topic } from "../../content";
import { rustVariables } from "../common/variables";
import { rustConditions } from "../common/conditions";
import { rustMatch } from "../common/match";
import { rustLoops } from "../common/loops";
import { rustFunctions } from "../common/functions";
import { rustRecursion } from "../common/recursion";
import { rustListsAndDictionaries } from "../common/lists-and-dictionaries";
import { rustStrings } from "../common/strings";
import { rustOwnership } from "./ownership";
import { rustSlices } from "./slices";
import { rustEnums } from "../common/enums";
import { rustOptionAndResult } from "./option-and-result";
import { rustTraits } from "./traits";
import { rustGenerics } from "../common/generics";
import { rustLifetimes } from "./lifetimes";
import { rustClosures } from "../common/closures";
import { rustIterators } from "./iterators";
import { rustModules } from "../common/modules";
import { rustSmartPointers } from "./smart-pointers";
import { rustThreads } from "../common/threads";

export const rustTrack: Topic[] = [
  rustVariables,
  rustConditions,
  rustMatch,
  rustLoops,
  rustFunctions,
  rustRecursion,
  rustListsAndDictionaries,
  rustStrings,
  rustOwnership,
  rustSlices,
  rustEnums,
  rustOptionAndResult,
  rustTraits,
  rustGenerics,
  rustLifetimes,
  rustClosures,
  rustIterators,
  rustModules,
  rustSmartPointers,
  rustThreads,
];
