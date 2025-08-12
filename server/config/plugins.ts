export default () => ({
  seo: {
    enabled: true,
  },
  upload: {
    config: {
      providerOptions: {
        localServer: {
          maxage: 300000
        },
      },
      sizeLimit: 250 * 1024 * 1024
    },
  },
});
