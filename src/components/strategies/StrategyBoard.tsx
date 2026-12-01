import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { srOnly } from '../../theme/neu';
import { fonts, motion, palette, soft } from '../../theme/tokens';
import { formatDate, formatMonth, formatPlain, formatSigned } from '../../strategies/format';
import { sortStrategies } from '../../strategies/ranking';
import type { RankedStrategy, SortDir } from '../../strategies/ranking';
import { Sparkline } from './Sparkline';

/** The two figures a row shows, which are also the two ways to order the table. */
const SORT_KEYS = ['totalReturn', 'sharpe', 'maxDrawdown', 'alpha', 'beta'] as const;
type TableSortKey = (typeof SORT_KEYS)[number];

const focusSx = { '&:focus-visible': { outline: `2px solid ${soft.accent}`, outlineOffset: 2 } } as const;

const Missing = () => (
  <Box component="span" aria-hidden sx={{ color: palette.textSubtle }}>
    –
  </Box>
);

const Negative = ({ children }: { children: ReactNode }) => (
  <Box component="span" sx={{ color: palette.redDeep }}>
    {children}
  </Box>
);

/**
 * The Community leaderboard: one table of published strategies, ordered by
 * return or Sharpe. It receives ranked rows and owns only the sort, so it
 * renders whatever snapshot it is given. Strategies deployed for under 30
 * days are listed last and carry no rank.
 */
export const StrategyBoard = ({ strategies, asOf }: { strategies: RankedStrategy[]; asOf: string }) => {
  const { t } = useTranslation('pages');
  const [sort, setSort] = useState<{ key: TableSortKey; dir: SortDir }>({ key: 'totalReturn', dir: 'desc' });
  const rows = useMemo(() => sortStrategies(strategies, sort.key, sort.dir), [strategies, sort]);

  const toggleSort = (key: TableSortKey) =>
    setSort((current) => (current.key === key ? { key, dir: current.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' }));

  const headSx = {
    py: 1.25,
    px: 1.25,
    borderBottom: `1px solid ${soft.text}`,
    fontFamily: fonts.sans,
    fontSize: '0.69rem',
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    color: soft.textSecondary,
    textAlign: 'right',
  } as const;
  const cellSx = {
    py: 2.5,
    px: 1.25,
    borderBottom: `1px solid ${palette.border}`,
    fontFamily: fonts.mono,
    fontVariantNumeric: 'tabular-nums',
    fontSize: '0.9rem',
    textAlign: 'right',
    whiteSpace: 'nowrap',
    verticalAlign: 'middle',
    color: soft.text,
  } as const;

  const signed = (value: number) => (value < 0 ? <Negative>{formatSigned(value)}</Negative> : formatSigned(value));
  const metric = (strategy: RankedStrategy, key: TableSortKey): ReactNode => {
    switch (key) {
      case 'totalReturn':
        return signed(strategy.totalReturn);
      case 'sharpe':
        return strategy.sharpe < 0 ? <Negative>{formatPlain(strategy.sharpe)}</Negative> : formatPlain(strategy.sharpe);
      case 'maxDrawdown':
        return strategy.maxDrawdown < 0 ? <Negative>{formatPlain(strategy.maxDrawdown, 1, '%')}</Negative> : formatPlain(strategy.maxDrawdown, 1, '%');
      case 'alpha':
        return strategy.alpha === null ? <Missing /> : signed(strategy.alpha);
      case 'beta':
        // Beta describes exposure, not quality, so it is never coloured.
        return strategy.beta === null ? (
          <Missing />
        ) : (
          <Box component="span" sx={{ color: soft.textSecondary }}>
            {formatPlain(strategy.beta)}
          </Box>
        );
    }
  };

  let rank = 0;

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      {/* The table is the one element allowed to be wider than a phone: it scrolls inside its own container. */}
      <Box sx={{ overflowX: 'auto', ...focusSx }} tabIndex={0} role="region" aria-label={t('strategies.board.caption')}>
        <Box component="table" sx={{ width: '100%', minWidth: 1000, borderCollapse: 'collapse' }}>
          <Box component="caption" sx={srOnly}>
            {t('strategies.board.caption')}
          </Box>
          <thead>
            <tr>
              <Box component="th" scope="col" sx={{ ...headSx, textAlign: 'left', width: 52 }}>
                {t('strategies.board.columns.rank')}
              </Box>
              <Box component="th" scope="col" sx={{ ...headSx, textAlign: 'left' }}>
                {t('strategies.board.columns.strategy')}
              </Box>
              <Box component="th" scope="col" sx={{ ...headSx, textAlign: 'left' }}>
                {t('strategies.board.columns.curve')}
              </Box>
              <Box component="th" scope="col" sx={{ ...headSx, textAlign: 'left' }}>
                {t('strategies.board.columns.published')}
              </Box>
              {SORT_KEYS.map((key) => {
                const active = sort.key === key;
                const column = t(`strategies.board.columns.${key}`);
                return (
                  <Box
                    component="th"
                    scope="col"
                    key={key}
                    aria-sort={active ? (sort.dir === 'desc' ? 'descending' : 'ascending') : undefined}
                    sx={{ ...headSx, p: 0 }}
                  >
                    <Box
                      component="button"
                      type="button"
                      onClick={() => toggleSort(key)}
                      title={t('strategies.board.sortBy', { column })}
                      sx={{
                        font: 'inherit',
                        letterSpacing: 'inherit',
                        textTransform: 'inherit',
                        color: active ? soft.text : 'inherit',
                        background: 'none',
                        border: 0,
                        cursor: 'pointer',
                        py: 1.25,
                        px: 1.25,
                        width: '100%',
                        textAlign: 'right',
                        transition: `color ${motion.fast}`,
                        '@media (hover: hover)': { '&:hover': { color: soft.text } },
                        '&:focus-visible': { outline: `2px solid ${soft.accent}`, outlineOffset: -2 },
                      }}
                    >
                      {column}
                      <Box component="span" aria-hidden sx={{ display: 'inline-block', width: 12, fontFamily: fonts.mono, letterSpacing: 0 }}>
                        {active ? (sort.dir === 'desc' ? '↓' : '↑') : ''}
                      </Box>
                    </Box>
                  </Box>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((strategy) => {
              if (!strategy.isNew) rank++;
              const top = !strategy.isNew && rank <= 3;
              const totalReturn = formatSigned(strategy.totalReturn);
              return (
                <Box component="tr" key={strategy.id} sx={{ '@media (hover: hover)': { '&:hover td, &:hover th': { bgcolor: 'rgba(18,20,26,0.02)' } } }}>
                  <Box component="td" sx={{ ...cellSx, textAlign: 'left', color: top ? soft.text : soft.textSecondary, fontWeight: top ? 500 : 400 }}>
                    {strategy.isNew ? <Box component="span" aria-label={t('strategies.board.unranked')}>–</Box> : rank}
                  </Box>
                  <Box component="th" scope="row" sx={{ ...cellSx, fontFamily: fonts.sans, fontWeight: 600, letterSpacing: '-0.01em', textAlign: 'left', whiteSpace: 'normal', minWidth: 180 }}>
                    {strategy.name}
                  </Box>
                  <Box component="td" sx={{ ...cellSx, textAlign: 'left' }}>
                    <Sparkline
                      values={strategy.equity}
                      label={t('strategies.board.curveLabel', { value: totalReturn })}
                      width={160}
                      height={44}
                      axis={{ from: formatMonth(strategy.publishedAt), to: formatMonth(asOf) }}
                    />
                  </Box>
                  <Box component="td" sx={{ ...cellSx, textAlign: 'left', fontFamily: fonts.sans, fontSize: '0.85rem', color: soft.textSecondary }}>
                    <time dateTime={strategy.publishedAt}>{formatDate(strategy.publishedAt)}</time>
                  </Box>
                  {SORT_KEYS.map((key) => (
                    <Box component="td" key={key} sx={{ ...cellSx, ...(sort.key === key && { fontWeight: 500 }) }}>
                      {metric(strategy, key)}
                    </Box>
                  ))}
                </Box>
              );
            })}
          </tbody>
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gap: 1 }}>
        <Typography sx={{ fontSize: '0.82rem', color: soft.textSecondary }}>
          {t('strategies.board.count', { total: strategies.length, date: formatDate(asOf) })}
        </Typography>
        <Typography sx={{ fontSize: '0.8rem', lineHeight: 1.6, color: soft.textSecondary, maxWidth: '96ch' }}>
          {t('strategies.board.footnote')}
        </Typography>
      </Box>
    </Box>
  );
};
