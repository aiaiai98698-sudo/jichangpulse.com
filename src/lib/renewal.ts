export type CurrencyCode = 'CNY' | 'USD';

export type BillingCycle =
  | 'monthly'
  | 'quarterly'
  | 'semiannual'
  | 'annual'
  | 'biennial'
  | 'triennial'
  | 'days_30'
  | 'days_31'
  | 'onetime'
  | 'custom_months';

export type MonthlyEligibility = 'yes' | 'no' | 'unknown';

export interface RenewalInput {
  currency: CurrencyCode;
  upfrontAmount: number | null;
  cycle: BillingCycle;
  customMonths?: number | null;
  monthlyEligible: MonthlyEligibility;
  comparableMonthlyCurrency?: CurrencyCode;
  comparableMonthlyPrice?: number | null;
  expectedUseMonths?: number | null;
  usedMonths?: number | null;
  totalQuotaGB?: number | null;
  remainingQuotaGB?: number | null;
  resetRule?: string;
  carryoverRule?: string;
  promoValid?: boolean;
  promoExpiredNote?: string;
}

export interface RenewalResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  limitations: string[];
  currency: CurrencyCode;
  cycle: BillingCycle;
  cycleMonths: number | null;
  actualUpfrontCents: number | null;
  actualUpfrontDisplay: string;
  amortizedMonthlyCents: number | null;
  amortizedMonthlyDisplay: string;
  independentMonthlyAllowed: MonthlyEligibility;
  independentMonthlyLabel: string;
  expectedMonthlySpendCents: number | null;
  expectedMonthlySpendDisplay: string;
  longVsMonthlyDiffCents: number | null;
  longVsMonthlyDiffDisplay: string;
  breakEvenMonths: number | null;
  breakEvenLabel: string;
  unusedProRataCents: number | null;
  unusedProRataDisplay: string;
  unusedProRataDisclaimer: string;
}

export interface TrafficPackInput {
  currency: CurrencyCode;
  upfrontAmount: number | null;
  totalQuotaGB: number | null;
  inputTrafficGB: number | null;
  multiplier: number | null;
  isAlreadyBilled: boolean;
  remainingQuotaGB?: number | null;
}

export interface TrafficPackResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  currency: CurrencyCode;
  actualUpfrontDisplay: string;
  totalQuotaDisplay: string;
  billedTrafficGB: number | null;
  billedTrafficDisplay: string;
  remainingAfterUsageGB: number | null;
  unitPricePerGBDisplay: string;
  quotaTypeNote: string;
}

const MAX_SAFE_AMOUNT = 1_000_000;
const MAX_SAFE_MONTHS = 120;
const MAX_SAFE_GB = 1_000_000;

export function toCents(amount: number): number {
  return Math.round(amount * 100);
}

export function formatCurrencyCents(cents: number, currency: CurrencyCode): string {
  const symbol = currency === 'USD' ? '$' : '¥';
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  const whole = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, '0');
  return `${sign}${symbol}${whole}.${frac}`;
}

export function resolveCycleMonths(cycle: BillingCycle, customMonths?: number | null): number | null {
  switch (cycle) {
    case 'monthly':
      return 1;
    case 'quarterly':
      return 3;
    case 'semiannual':
      return 6;
    case 'annual':
      return 12;
    case 'biennial':
      return 24;
    case 'triennial':
      return 36;
    case 'custom_months':
      return typeof customMonths === 'number' && Number.isFinite(customMonths) && customMonths > 0
        ? customMonths
        : null;
    case 'days_30':
    case 'days_31':
    case 'onetime':
      return null;
  }
}

export function calculateRenewal(input: RenewalInput): RenewalResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const limitations: string[] = [];

  const currency = input.currency;
  const upfront = input.upfrontAmount;

  if (upfront === null || upfront === undefined || Number.isNaN(upfront)) {
    errors.push('请输入有效的实际首付金额。');
  } else if (upfront < 0) {
    errors.push('实际首付金额不能为负数。');
  } else if (upfront === 0) {
    warnings.push('首付金额为 0：免费或零元展示不能自动推断为常规续费价格，请核实资格与续费条款。');
  } else if (upfront > MAX_SAFE_AMOUNT) {
    errors.push(`实际首付金额超出合理试算上限（${MAX_SAFE_AMOUNT}）。`);
  }

  if (input.promoValid === false) {
    warnings.push(
      input.promoExpiredNote?.trim() ||
        '所选优惠已失效或超出有效期：本次试算不采用失效优惠价，请改填当前结算页原价。'
    );
  }

  if (
    input.comparableMonthlyCurrency &&
    input.comparableMonthlyCurrency !== currency &&
    input.comparableMonthlyPrice !== null &&
    input.comparableMonthlyPrice !== undefined
  ) {
    errors.push(
      `不同币种（${currency} 与 ${input.comparableMonthlyCurrency}）禁止直接比较，请统一币种后再计算回本周期与差额。`
    );
  }

  if (input.expectedUseMonths !== null && input.expectedUseMonths !== undefined) {
    if (!Number.isFinite(input.expectedUseMonths) || input.expectedUseMonths <= 0) {
      errors.push('预计使用时间必须大于 0 个月。');
    } else if (input.expectedUseMonths > MAX_SAFE_MONTHS) {
      errors.push(`预计使用时间超出试算上限（${MAX_SAFE_MONTHS} 个月）。`);
    }
  }

  if (input.usedMonths !== null && input.usedMonths !== undefined) {
    if (!Number.isFinite(input.usedMonths) || input.usedMonths < 0) {
      errors.push('已使用时间不能为负数。');
    }
  }

  if (input.comparableMonthlyPrice !== null && input.comparableMonthlyPrice !== undefined) {
    if (!Number.isFinite(input.comparableMonthlyPrice) || input.comparableMonthlyPrice <= 0) {
      errors.push('真实可比月付价格必须大于 0（若无独立月付请留空）。');
    } else if (input.comparableMonthlyPrice > MAX_SAFE_AMOUNT) {
      errors.push(`真实可比月付价格超出合理试算上限（${MAX_SAFE_AMOUNT}）。`);
    }
  }

  const cycleMonths = resolveCycleMonths(input.cycle, input.customMonths);
  if (input.cycle === 'custom_months' && cycleMonths === null) {
    errors.push('自定义月数周期必须填写大于 0 的月数。');
  }
  if (input.cycle === 'days_30' || input.cycle === 'days_31') {
    limitations.push(
      `${input.cycle === 'days_30' ? '30天' : '31天'}周期已按天数独立记录，不自动等同自然月；不强行折算自然月均价。`
    );
  }
  if (input.cycle === 'onetime') {
    limitations.push(
      '一次性总量包按“次”与总流量独立核算，不折算月均价，也不得将总量误写为每月流量。'
    );
  }

  if (errors.length > 0 || upfront === null || upfront === undefined) {
    return {
      valid: false,
      errors,
      warnings,
      limitations,
      currency,
      cycle: input.cycle,
      cycleMonths,
      actualUpfrontCents: null,
      actualUpfrontDisplay: '—',
      amortizedMonthlyCents: null,
      amortizedMonthlyDisplay: '—',
      independentMonthlyAllowed: input.monthlyEligible,
      independentMonthlyLabel: formatEligibilityLabel(input.monthlyEligible),
      expectedMonthlySpendCents: null,
      expectedMonthlySpendDisplay: '—',
      longVsMonthlyDiffCents: null,
      longVsMonthlyDiffDisplay: '—',
      breakEvenMonths: null,
      breakEvenLabel: '无法计算（输入未通过校验）',
      unusedProRataCents: null,
      unusedProRataDisplay: '—',
      unusedProRataDisclaimer: '按时间比例估算的未使用成本不等于商家实际可退金额。',
    };
  }

  const actualUpfrontCents = toCents(upfront);
  const actualUpfrontDisplay = formatCurrencyCents(actualUpfrontCents, currency);

  let amortizedMonthlyCents: number | null = null;
  let amortizedMonthlyDisplay = '—（按次/按天周期不折算自然月）';
  if (cycleMonths !== null && cycleMonths > 0) {
    amortizedMonthlyCents = Math.round(actualUpfrontCents / cycleMonths);
    amortizedMonthlyDisplay = `${formatCurrencyCents(amortizedMonthlyCents, currency)} / 月`;
    if (cycleMonths > 1 && input.monthlyEligible === 'no') {
      limitations.push(
        `折算月均 ${formatCurrencyCents(amortizedMonthlyCents, currency)} 仅为按 ${cycleMonths} 个月摊平的结果，不能以该价格单月购买，首次应付仍为 ${actualUpfrontDisplay}。`
      );
    }
  }

  // Comparable monthly spend & break-even
  let expectedMonthlySpendCents: number | null = null;
  let expectedMonthlySpendDisplay = '—（缺少真实可比月付价或预计使用月数）';
  let longVsMonthlyDiffCents: number | null = null;
  let longVsMonthlyDiffDisplay = '—（需填写同套餐真实月付价与预计使用月数）';
  let breakEvenMonths: number | null = null;
  let breakEvenLabel = '不适用（缺少同套餐真实可比月付价格）';

  const hasComparableMonthly =
    input.comparableMonthlyPrice !== null &&
    input.comparableMonthlyPrice !== undefined &&
    input.comparableMonthlyPrice > 0 &&
    input.monthlyEligible !== 'no';

  if (input.monthlyEligible === 'no') {
    breakEvenLabel = '不适用（该套餐不支持独立月付，请勿用折算月均反推回本）';
    if (input.comparableMonthlyPrice && input.comparableMonthlyPrice > 0) {
      warnings.push(
        '当前标记为“不能单独月付”，若填写的是其他档位的月付参考价，请确认两者额度与线路条件是否一致。'
      );
      const compCents = toCents(input.comparableMonthlyPrice);
      breakEvenMonths = Math.ceil(actualUpfrontCents / compCents);
      breakEvenLabel = `约第 ${breakEvenMonths} 个月（跨档参考：须核对相同套餐条件）`;
      if (input.expectedUseMonths && input.expectedUseMonths > 0) {
        expectedMonthlySpendCents = Math.round(compCents * input.expectedUseMonths);
        expectedMonthlySpendDisplay = formatCurrencyCents(expectedMonthlySpendCents, currency);
        longVsMonthlyDiffCents = actualUpfrontCents - expectedMonthlySpendCents;
        longVsMonthlyDiffDisplay = formatDiff(longVsMonthlyDiffCents, currency);
      }
    }
  } else if (hasComparableMonthly && input.comparableMonthlyPrice) {
    const compCents = toCents(input.comparableMonthlyPrice);
    if (actualUpfrontCents > 0) {
      breakEvenMonths = Math.ceil(actualUpfrontCents / compCents);
      breakEvenLabel = `第 ${breakEvenMonths} 个月（向上取整，前提：相同套餐条件与在售价格）`;
    } else {
      breakEvenMonths = 0;
      breakEvenLabel = '首付为 0，无回本周期';
    }
    if (input.expectedUseMonths && input.expectedUseMonths > 0) {
      expectedMonthlySpendCents = Math.round(compCents * input.expectedUseMonths);
      expectedMonthlySpendDisplay = formatCurrencyCents(expectedMonthlySpendCents, currency);
      longVsMonthlyDiffCents = actualUpfrontCents - expectedMonthlySpendCents;
      longVsMonthlyDiffDisplay = formatDiff(longVsMonthlyDiffCents, currency);
    }
  } else {
    limitations.push('未提供真实可比月付价格，因此不输出理论回本月份与长短周期差额。');
  }

  // Pro-rata unused period cost
  let unusedProRataCents: number | null = null;
  let unusedProRataDisplay = '—（填写周期月数与已使用时间后估算）';
  if (
    cycleMonths !== null &&
    cycleMonths > 0 &&
    input.usedMonths !== null &&
    input.usedMonths !== undefined
  ) {
    if (input.usedMonths > cycleMonths) {
      warnings.push('已使用时间超过当前账期月数，未使用期限比例成本按 0 计。');
      unusedProRataCents = 0;
    } else {
      const remainingRatio = (cycleMonths - input.usedMonths) / cycleMonths;
      unusedProRataCents = Math.round(actualUpfrontCents * remainingRatio);
    }
    unusedProRataDisplay = formatCurrencyCents(unusedProRataCents, currency);
  }

  if (!input.resetRule?.trim()) {
    limitations.push('未填写流量重置规则：无法确认是购买日起每30天刷新还是自然月1日刷新。');
  }
  if (!input.carryoverRule?.trim()) {
    limitations.push('未填写结转与提前续费规则：无明确条款前，不得假设剩余流量自动结转或提前续费立即重置。');
  }

  return {
    valid: true,
    errors,
    warnings,
    limitations,
    currency,
    cycle: input.cycle,
    cycleMonths,
    actualUpfrontCents,
    actualUpfrontDisplay,
    amortizedMonthlyCents,
    amortizedMonthlyDisplay,
    independentMonthlyAllowed: input.monthlyEligible,
    independentMonthlyLabel: formatEligibilityLabel(input.monthlyEligible),
    expectedMonthlySpendCents,
    expectedMonthlySpendDisplay,
    longVsMonthlyDiffCents,
    longVsMonthlyDiffDisplay,
    breakEvenMonths,
    breakEvenLabel,
    unusedProRataCents,
    unusedProRataDisplay,
    unusedProRataDisclaimer:
      '重要提示：按时间比例计算的尚未使用期限成本仅反映沉没/敞口估算，绝不等于商家退款金额（实际退款政策以结算页与服务条款为准）。',
  };
}

export function calculateTrafficPack(input: TrafficPackInput): TrafficPackResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (input.upfrontAmount !== null && input.upfrontAmount !== undefined) {
    if (!Number.isFinite(input.upfrontAmount) || input.upfrontAmount < 0 || input.upfrontAmount > MAX_SAFE_AMOUNT) {
      errors.push('一次性首付金额须在 0 至 1,000,000 之间。');
    }
  }
  if (input.totalQuotaGB === null || input.totalQuotaGB === undefined || !Number.isFinite(input.totalQuotaGB) || input.totalQuotaGB <= 0 || input.totalQuotaGB > MAX_SAFE_GB) {
    errors.push('请输入大于 0 的一次性总流量额度（GB）。');
  }
  if (input.inputTrafficGB === null || input.inputTrafficGB === undefined || !Number.isFinite(input.inputTrafficGB) || input.inputTrafficGB < 0 || input.inputTrafficGB > MAX_SAFE_GB) {
    errors.push('请输入大于或等于 0 的使用流量数值（GB）。');
  }
  if (input.multiplier === null || input.multiplier === undefined || !Number.isFinite(input.multiplier) || input.multiplier <= 0 || input.multiplier > 100) {
    errors.push('节点倍率须大于 0 且不超过 100。');
  }

  if (errors.length > 0 || input.totalQuotaGB === null || input.inputTrafficGB === null || input.multiplier === null) {
    return {
      valid: false,
      errors,
      warnings,
      currency: input.currency,
      actualUpfrontDisplay: '—',
      totalQuotaDisplay: '—',
      billedTrafficGB: null,
      billedTrafficDisplay: '—',
      remainingAfterUsageGB: null,
      unitPricePerGBDisplay: '—',
      quotaTypeNote: '一次性总量包不按月刷新，请勿写成 GB/月。',
    };
  }

  // Prevent double-multiplying already-billed traffic!
  const billedTrafficGB = input.isAlreadyBilled
    ? round2(input.inputTrafficGB)
    : round2(input.inputTrafficGB * input.multiplier);

  if (input.isAlreadyBilled && input.multiplier !== 1) {
    warnings.push(
      `当前输入已勾选“面板已计费流量”，不再重复乘以 ${input.multiplier}x 倍率，防止重复放大计费量。`
    );
  }

  const baseRemaining =
    input.remainingQuotaGB !== null && input.remainingQuotaGB !== undefined && Number.isFinite(input.remainingQuotaGB)
      ? input.remainingQuotaGB
      : input.totalQuotaGB;
  const remainingAfterUsageGB = round2(Math.max(0, baseRemaining - billedTrafficGB));

  if (billedTrafficGB > baseRemaining) {
    warnings.push('本次计费流量已超出当前可用剩余总量，套餐可能触发限速或断流。');
  }

  const upfrontCents = input.upfrontAmount !== null && input.upfrontAmount !== undefined ? toCents(input.upfrontAmount) : null;
  const actualUpfrontDisplay =
    upfrontCents !== null ? formatCurrencyCents(upfrontCents, input.currency) : '—（未填价格）';
  const unitPricePerGBDisplay =
    upfrontCents !== null && input.totalQuotaGB > 0
      ? `${formatCurrencyCents(Math.round(upfrontCents / input.totalQuotaGB), input.currency)} / GB（按一次性总量摊算，不含高倍率折损）`
      : '—';

  return {
    valid: true,
    errors,
    warnings,
    currency: input.currency,
    actualUpfrontDisplay,
    totalQuotaDisplay: `共 ${round2(input.totalQuotaGB)} GB（一次性总量，非每月额度）`,
    billedTrafficGB,
    billedTrafficDisplay: `${billedTrafficGB} GB`,
    remainingAfterUsageGB,
    unitPricePerGBDisplay,
    quotaTypeNote:
      '一次性总量包扣减同一份流量池，不按周期重置；若节点倍率 > 1x，按实际传输量乘倍率扣减，面板已计费数值不再重复乘倍率。',
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function formatEligibilityLabel(v: MonthlyEligibility): string {
  if (v === 'yes') return '支持独立月付';
  if (v === 'no') return '不可单独月付（需按所选长周期一次支付）';
  return '未核实（待查阅商家结算页）';
}

function formatDiff(diffCents: number, currency: CurrencyCode): string {
  if (diffCents === 0) return `${formatCurrencyCents(0, currency)}（持平）`;
  if (diffCents < 0) {
    return `长周期预计少付 ${formatCurrencyCents(Math.abs(diffCents), currency)}（前提：按预计时长用满）`;
  }
  return `长周期预计多付 ${formatCurrencyCents(diffCents, currency)}（按预计时长看月付更省或敞口更低）`;
}
