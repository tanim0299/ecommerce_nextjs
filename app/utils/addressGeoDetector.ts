export interface GeoEntity {
  id: number;
  name: string;
  bn_name?: string;
  division_id?: number;
  district_id?: number;
  country_id?: number;
}

export interface AddressDetectionResult {
  divisionId: number | null;
  districtId: number | null;
  upazilaId: number | null;
  labels: {
    upazila?: string;
    district?: string;
    division?: string;
  };
}

// Common Bangladeshi district spelling variants, short forms, and frequent typos -> canonical DB district substrings
const DISTRICT_ALIASES: Record<string, string[]> = {
  narayanganj: ['naranganj', 'narayangonj', 'naraynganj', 'narayongonj', 'naryanganj', 'narayanganj', 'n.ganj', 'nganj'],
  comilla: ['cumilla', 'kumilla', 'comila', 'kumila', 'comilla'],
  barisal: ['barishal', 'borisal', 'borishal', 'barisal'],
  bogura: ['bogra', 'bagura', 'bogura'],
  jashore: ['jessore', 'joshor', 'jossore', 'jashore'],
  coxsbazar: ["cox's bazar", 'coxs bazar', 'cox bazar', 'coxsbazar', 'coxsbajar', 'coxbazar'],
  chittagong: ['chittagong', 'chattogram', 'chattagram', 'chitagong', 'chittagonj', 'chatogram', 'ctg'],
  sylhet: ['sylhet', 'sylet', 'silhet', 'sylht'],
  rajshahi: ['rajshahi', 'rajshai', 'rajshhi'],
  mymensingh: ['mymensingh', 'mymensing', 'moymonsing', 'mymenshingh', 'mymensingha'],
  brahmanbaria: ['brahmanbaria', 'brahman baria', 'brammanbaria', 'b.baria', 'b baria'],
  chapainawabganj: ['chapainawabganj', 'chapai', 'chapai nawabganj'],
  gazipur: ['gazipur', 'gazipr', 'gajipur', 'gazepur'],
  narsingdi: ['narsingdi', 'narshingdi', 'norshingdi', 'narsingdhi'],
  munshiganj: ['munshiganj', 'munshigonj', 'munshigang'],
  manikganj: ['manikganj', 'manikgonj', 'manikgang'],
  tangail: ['tangail', 'tangile', 'tangayel'],
  dhaka: ['dhaka', 'daca', 'dhka', 'dhk'],
  khulna: ['khulna', 'khlna'],
  rangpur: ['rangpur', 'rongpur', 'rangpr'],
  dinajpur: ['dinajpur', 'dinajpr'],
  feni: ['feni', 'pheni'],
  noakhali: ['noakhali', 'nowakhali', 'noakali'],
  sirajganj: ['sirajganj', 'sirajgonj', 'shirajganj'],
  sunamganj: ['sunamganj', 'sunamgonj'],
  habiganj: ['habiganj', 'hobiganj', 'habigonj'],
  moulvibazar: ['moulvibazar', 'moulovibazar', 'maulvibazar'],
  jhenaidah: ['jhenaidah', 'jhenidah', 'jhinaidah'],
  kushtia: ['kushtia', 'kustia'],
  bagerhat: ['bagerhat', 'bagherhat'],
  patuakhali: ['patuakhali', 'patukhali'],
  pirojpur: ['pirojpur', 'pirajpur'],
  jhalakathi: ['jhalakathi', 'jhalokathi', 'jhalokati'],
  khagrachhari: ['khagrachhari', 'khagrachari'],
  bandarban: ['bandarban', 'bandarbon'],
  lakshmipur: ['lakshmipur', 'laxmipur'],
  kishoreganj: ['kishoreganj', 'kishoregonj'],
  shariatpur: ['shariatpur', 'shoriotpur'],
  faridpur: ['faridpur', 'foridpur'],
  gopalganj: ['gopalganj', 'gopalgonj'],
  netrokona: ['netrokona', 'netrakona'],
  gaibandha: ['gaibandha', 'gaibanda'],
  thakurgaon: ['thakurgaon', 'thakurgao'],
  panchagarh: ['panchagarh', 'panchagar'],
  lalmonirhat: ['lalmonirhat', 'lalmonirhut'],
  nilphamari: ['nilphamari', 'nilfamari'],
};

const DHAKA_AREAS = [
  'dhanmondi', 'mirpur', 'gulshan', 'banani', 'uttara', 'motijheel', 'mohammadpur',
  'adabor', 'badda', 'bashundhara', 'rampura', 'jatrabari', 'old dhaka', 'puran dhaka',
  'farmgate', 'mohakhali', 'lalbagh', 'tejgaon', 'khilgaon', 'malibagh', 'shantinagar',
  'pallabi', 'kafrul', 'cantonment', 'wari', 'keraniganj', 'savar', 'dhamrai', 'ashulia',
  'bawnia', 'banasree', 'nikunja', 'niketan', 'baridhara', 'kalabagan', 'elephant road',
  'panthapath', 'karwan bazar', 'mugda', 'basabo', 'demra', 'shyamoli', 'kallyanpur',
  'gabtoli', 'uttarkhan', 'dakkhinkhan', 'khilkhet', 'vatara', 'aftabnagar', 'hazaribagh',
  'azimpur', 'paltan', 'kakrail', 'moghbazar', 'eskaton', 'shukrabad', 'shewrapara',
  'kazipara', 'agargaon', 'zigatola', 'jigatola', 'bosila', 'boshila',
  'ধানমন্ডি', 'মিরপুর', 'গুলশান', 'বনানী', 'উত্তরা', 'মতিঝিল', 'মোহাম্মদপুর', 'আদাবর',
  'বাড্ডা', 'বসুন্ধরা', 'রামপুরা', 'যাত্রাবাড়ী', 'যাত্রাবাড়ি', 'ফার্মগেট', 'মহাখালী',
  'লালবাগ', 'তেজগাঁও', 'খিলগাঁও', 'শ্যামলী', 'মালিবাগ', 'বনশ্রী', 'ওয়ারী', 'সাভার',
];

const CHITTAGONG_AREAS = [
  'chittagong', 'chattogram', 'chattagram', 'ctg', 'agrabad', 'gec', 'nasirabad',
  'halishahar', 'khulshi', 'panchlaish', 'patenga', 'muradpur', 'bahaddarhat',
  'chawkbazar', 'kotwali', 'chandgaon', 'pahartali', 'akbar shah', 'bakalia',
  'bayezid', 'epz', 'karnafuli',
  'আগ্রাবাদ', 'জিইসি', 'নাসিরাবাদ', 'হালিশহর', 'চট্টগ্রাম', 'চিটাগাং',
  'খুলশী', 'পাঁচলাইশ', 'পতেঙ্গা', 'মুরাদপুর', 'বহদ্দারহাট', 'চকবাজার',
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsWholeTerm(normalizedText: string, rawText: string, term: string): boolean {
  const clean = term.trim().toLowerCase();
  if (!clean) return false;
  if (/[^\x00-\x7F]/.test(clean)) {
    return rawText.includes(term.trim());
  }
  const regex = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(clean)}(?:$|[^a-z0-9])`, 'i');
  return regex.test(normalizedText);
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[n];
}

function findDistrictByCanonicalName(districts: GeoEntity[], canonicalKey: string): GeoEntity | null {
  return (
    districts.find((d) => {
      const parts = (d.name || '').toLowerCase().split(/[/|,()-]+/).map((s) => s.trim());
      return parts.some((p) => p === canonicalKey || p.includes(canonicalKey));
    }) || null
  );
}

function matchUpazilaInList(
  list: GeoEntity[],
  normalizedText: string,
  rawText: string
): GeoEntity | null {
  const sorted = [...list].sort((a, b) => (b.name?.length || 0) - (a.name?.length || 0));
  for (const u of sorted) {
    const uName = (u.name || '').toLowerCase().trim();
    const uBnName = (u.bn_name || '').trim();
    if (uName.length >= 3 && containsWholeTerm(normalizedText, rawText, uName)) {
      return u;
    }
    if (uBnName.length >= 2 && rawText.includes(uBnName)) {
      return u;
    }
  }
  return null;
}

export function detectLocationFromAddress(
  rawAddress: string,
  districts: GeoEntity[],
  upazilas: GeoEntity[],
  divisions: GeoEntity[]
): AddressDetectionResult {
  if (!rawAddress || !rawAddress.trim()) {
    return { divisionId: null, districtId: null, upazilaId: null, labels: {} };
  }

  const norm = rawAddress.toLowerCase().replace(/[,._/-]+/g, ' ').replace(/\s+/g, ' ').trim();
  const words = norm.split(/\s+/).filter(Boolean);

  let matchedDistrict: GeoEntity | null = null;
  let matchedUpazila: GeoEntity | null = null;
  let matchedDivision: GeoEntity | null = null;

  // 1. Explicit District match FIRST (exact word-boundary match on English/Bengali names + sub-names)
  // This ensures "Adabor 10, Mohammadpur, Dhaka" always resolves to Dhaka instead of Magura's Mohammadpur upazila.
  const sortedDistricts = [...districts].sort((a, b) => (b.name?.length || 0) - (a.name?.length || 0));
  for (const d of sortedDistricts) {
    const subNames = (d.name || '')
      .toLowerCase()
      .split(/[/|,()-]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    for (const sn of subNames) {
      if (sn.length >= 3 && containsWholeTerm(norm, rawAddress, sn)) {
        matchedDistrict = d;
        break;
      }
    }
    if (matchedDistrict) break;

    const dBnName = (d.bn_name || '').trim();
    if (dBnName.length >= 2 && rawAddress.includes(dBnName)) {
      matchedDistrict = d;
      break;
    }
  }

  // 2. Exact District Alias match (e.g. Cumilla, Barishal, Bogra, Jessore, Naranganj, Chattogram, Sylet)
  if (!matchedDistrict) {
    for (const [canonical, aliases] of Object.entries(DISTRICT_ALIASES)) {
      const hit = aliases.some((alias) => containsWholeTerm(norm, rawAddress, alias));
      if (hit) {
        matchedDistrict = findDistrictByCanonicalName(districts, canonical);
        if (matchedDistrict) break;
      }
    }
  }

  // 3. Well-known Dhaka & Chittagong metro neighborhoods (checked BEFORE global upazilas so "Mohammadpur" or "Mirpur"
  // without a district name resolves to Dhaka rather than Magura/Kushtia upazilas)
  if (!matchedDistrict) {
    for (const area of DHAKA_AREAS) {
      if (containsWholeTerm(norm, rawAddress, area)) {
        matchedDistrict = districts.find((d) => (d.name || '').toLowerCase() === 'dhaka') || null;
        break;
      }
    }
  }

  if (!matchedDistrict) {
    for (const area of CHITTAGONG_AREAS) {
      if (containsWholeTerm(norm, rawAddress, area)) {
        matchedDistrict = findDistrictByCanonicalName(districts, 'chittagong')
          || findDistrictByCanonicalName(districts, 'chattagram');
        break;
      }
    }
  }

  // 4. Fuzzy (typo-tolerant) District match for misspelled names like "naranganj", "rajshai", "gazipr"
  if (!matchedDistrict && districts.length > 0) {
    const candidates: Array<{ key: string; district: GeoEntity }> = [];
    for (const d of districts) {
      const subNames = (d.name || '')
        .toLowerCase()
        .split(/[/|,()-]+/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 4);
      for (const sn of subNames) {
        candidates.push({ key: sn.replace(/[^a-z0-9]/g, ''), district: d });
      }
    }
    for (const [canonical, aliases] of Object.entries(DISTRICT_ALIASES)) {
      const dist = findDistrictByCanonicalName(districts, canonical);
      if (!dist) continue;
      for (const alias of aliases) {
        const clean = alias.replace(/[^a-z0-9]/g, '');
        if (clean.length >= 4) candidates.push({ key: clean, district: dist });
      }
    }

    const tokenList = [...words];
    for (let i = 0; i < words.length - 1; i++) {
      tokenList.push(`${words[i]}${words[i + 1]}`);
    }

    let bestDist = Infinity;
    let bestDistrict: GeoEntity | null = null;
    for (const rawToken of tokenList) {
      const token = rawToken.replace(/[^a-z0-9]/g, '');
      if (token.length < 4) continue;
      const maxEdits = token.length >= 7 ? 2 : 1;

      for (const cand of candidates) {
        if (cand.key[0] !== token[0]) continue;
        if (Math.abs(cand.key.length - token.length) > maxEdits) continue;
        const dist = levenshtein(token, cand.key);
        if (dist <= maxEdits && dist < bestDist) {
          bestDist = dist;
          bestDistrict = cand.district;
        }
      }
    }
    if (bestDistrict) {
      matchedDistrict = bestDistrict;
    }
  }

  // 5. Upazila match:
  // - If district is already matched, scope upazila lookup to THAT district only.
  // - If no district matched at all, search all upazilas globally and infer the district.
  if (matchedDistrict) {
    const scopedUpazilas = upazilas.filter((u) => Number(u.district_id) === Number(matchedDistrict?.id));
    matchedUpazila = matchUpazilaInList(scopedUpazilas, norm, rawAddress);
  } else {
    matchedUpazila = matchUpazilaInList(upazilas, norm, rawAddress);
    if (matchedUpazila && matchedUpazila.district_id) {
      matchedDistrict = districts.find((d) => Number(d.id) === Number(matchedUpazila?.district_id)) || null;
    }
  }

  // 6. Division lookup
  if (matchedDistrict?.division_id) {
    matchedDivision = divisions.find((div) => Number(div.id) === Number(matchedDistrict?.division_id)) || null;
  }
  if (!matchedDivision) {
    for (const div of divisions) {
      const divName = (div.name || '').toLowerCase().trim();
      const divBnName = (div.bn_name || '').trim();
      if (divName.length >= 3 && containsWholeTerm(norm, rawAddress, divName)) {
        matchedDivision = div;
        break;
      }
      if (divBnName.length >= 2 && rawAddress.includes(divBnName)) {
        matchedDivision = div;
        break;
      }
    }
  }

  return {
    upazilaId: matchedUpazila ? matchedUpazila.id : null,
    districtId: matchedDistrict ? matchedDistrict.id : null,
    divisionId: matchedDivision ? matchedDivision.id : (matchedDistrict?.division_id || null),
    labels: {
      upazila: matchedUpazila?.name,
      district: matchedDistrict?.name,
      division: matchedDivision?.name,
    },
  };
}
